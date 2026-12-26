import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { url } from './url';

export interface CoverImage {
  src: string;
  width?: number;
  height?: number;
  webpSrcset?: string;
}

const sizeCache = new Map<string, { width: number; height: number } | undefined>();

function readImageSize(filePath: string): { width: number; height: number } | undefined {
  if (sizeCache.has(filePath)) return sizeCache.get(filePath);
  if (!existsSync(filePath)) {
    sizeCache.set(filePath, undefined);
    return undefined;
  }
  const buf = readFileSync(filePath);
  let size: { width: number; height: number } | undefined;

  // PNG: 8-byte signature + IHDR chunk (width at offset 16, height at offset 20)
  if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    size = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // JPEG: scan for SOF markers carrying frame dimensions
  else if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 3 < buf.length) {
      while (i < buf.length && buf[i] === 0xff) i++;
      if (i >= buf.length) break;
      const marker = buf[i++];
      if (marker === 0xd9 || marker === 0xda) break; // EOI or SOS
      if (marker >= 0xd0 && marker <= 0xd8) continue; // standalone markers
      if (i + 1 >= buf.length) break;
      const len = buf.readUInt16BE(i);
      if (
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf)
      ) {
        if (i + 6 < buf.length) {
          size = { height: buf.readUInt16BE(i + 3), width: buf.readUInt16BE(i + 5) };
        }
        break;
      }
      i += len;
    }
  }

  sizeCache.set(filePath, size);
  return size;
}

/**
 * Resolves a public cover image path (e.g. "/images/geowarlock.jpg") to its URL,
 * pixel dimensions, and optional responsive WebP srcset if sibling .webp files exist.
 */
export function coverImage(publicPath: string): CoverImage {
  const rel = publicPath.replace(/^\//, '');
  const fullPath = join(process.cwd(), 'public', rel);
  const dims = readImageSize(fullPath);

  const stem = rel.replace(/\.[^.]+$/, '');
  const smallRel = `${stem}-640.webp`;
  const fullRel = `${stem}.webp`;
  const candidates: string[] = [];

  if (existsSync(join(process.cwd(), 'public', smallRel))) {
    candidates.push(`${url(smallRel)} 640w`);
  }
  if (existsSync(join(process.cwd(), 'public', fullRel))) {
    candidates.push(`${url(fullRel)} ${dims?.width ?? 1280}w`);
  }

  return {
    src: url(rel),
    width: dims?.width,
    height: dims?.height,
    webpSrcset: candidates.length > 0 ? candidates.join(', ') : undefined,
  };
}
