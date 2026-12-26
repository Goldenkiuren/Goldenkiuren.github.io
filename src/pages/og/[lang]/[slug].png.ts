/**
 * Link preview images (Open Graph), one per page and language, made at build time.
 * /og/<lang>/home.png for the home page, /og/<lang>/<project>.png for each project.
 * Same look as the site: a sky and meadow scene with a glossy glass window in front.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { langs, t, type Lang } from '../../../i18n/ui';
import { name } from '../../../data/profile';
import { categories, projectLang, projectSlug } from '../../../lib/projects';

type Card = { kicker: string; title: string; text: string; green: boolean; image?: string };

export const getStaticPaths: GetStaticPaths = async () => {
  const projects = await getCollection('projects', (p) => !p.data.placeholder);
  const home = langs.map((lang) => {
    const s = t(lang);
    const card: Card = { kicker: s.hero.role, title: name, text: s.hero.tagline, green: false };
    return { params: { lang, slug: 'home' }, props: { card } };
  });
  const pages = projects.map((p) => {
    const lang = projectLang(p) as Lang;
    const s = t(lang);
    const card: Card = {
      kicker: s.nav[categories[p.data.category].nav],
      title: p.data.title,
      text: p.data.summary,
      green: p.data.category === 'game',
      image: p.data.image,
    };
    return { params: { lang, slug: projectSlug(p) }, props: { card } };
  });
  return [...home, ...pages];
};

const font = (pkg: string, file: string) => readFileSync(join(process.cwd(), 'node_modules', pkg, 'files', file));
const fonts = [
  { name: 'Inter', data: font('@fontsource/inter', 'inter-latin-400-normal.woff'), weight: 400 as const },
  { name: 'Inter', data: font('@fontsource/inter', 'inter-latin-600-normal.woff'), weight: 600 as const },
  { name: 'Inter', data: font('@fontsource/inter', 'inter-latin-700-normal.woff'), weight: 700 as const },
];

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '…' : s);
const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

// tiny helper to write satori trees without JSX
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}) => ({
  type,
  props: { style, children, ...extra },
});

// sky, sun, clouds and rolling meadow hills, like the site's hero
const scene = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0857b5"/><stop offset=".45" stop-color="#1f86e0"/><stop offset=".8" stop-color="#4cb2f2"/><stop offset="1" stop-color="#9edcff"/>
    </linearGradient>
    <radialGradient id="sun" cx="1010" cy="70" r="330" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff"/><stop offset=".12" stop-color="#fffbe0" stop-opacity=".95"/><stop offset=".45" stop-color="#fff6c0" stop-opacity=".25"/><stop offset="1" stop-color="#fff6c0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe04a"/><stop offset="1" stop-color="#3d9e1c"/></linearGradient>
    <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fd236"/><stop offset="1" stop-color="#23821a"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <g opacity=".22" stroke="#fff" stroke-width="40">
    <path d="M1010 70 L700 -40"/><path d="M1010 70 L640 160"/><path d="M1010 70 L760 420"/><path d="M1010 70 L1220 300"/>
  </g>
  <rect width="1200" height="630" fill="url(#sun)"/>
  <g fill="#fff" opacity=".92">
    <path d="M90 120 a26 26 0 0 1 46 -12 a32 32 0 0 1 58 10 a22 22 0 0 1 2 44 h-102 a22 22 0 0 1 -4 -42z"/>
    <path d="M780 40 a20 20 0 0 1 36 -9 a25 25 0 0 1 45 8 a17 17 0 0 1 1 34 h-80 a17 17 0 0 1 -2 -33z" opacity=".85"/>
  </g>
  <path d="M0 560 C 200 500 380 520 560 548 C 760 580 960 520 1200 540 L1200 630 L0 630 Z" fill="url(#hillBack)"/>
  <path d="M0 590 C 240 556 470 600 700 584 C 900 570 1060 590 1200 578 L1200 630 L0 630 Z" fill="url(#hillFront)"/>
  <path d="M0 590 C 240 556 470 600 700 584 C 900 570 1060 590 1200 578" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none"/>
</svg>`);

// the glossy orb from the header, sky over sea, used as the home page's picture
const orb = (size: number) =>
  svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>
    <clipPath id="c"><circle cx="32" cy="32" r="30"/></clipPath>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1673d8"/><stop offset="1" stop-color="#8fdcff"/></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36b2f2"/><stop offset="1" stop-color="#0a4f9e"/></linearGradient>
    <radialGradient id="sun"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#fff8c0"/><stop offset="1" stop-color="#fff8c0" stop-opacity="0"/></radialGradient>
    <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
  </defs>
  <g clip-path="url(#c)">
    <rect width="64" height="34" fill="url(#sky)"/>
    <circle cx="44" cy="15" r="11" fill="url(#sun)"/>
    <path d="M10 22 a5 5 0 0 1 9-3 a6 6 0 0 1 11 2 a4 4 0 0 1 0 8 h-19 a4 4 0 0 1 -1-7z" fill="#fff"/>
    <rect y="33" width="64" height="31" fill="url(#sea)"/>
    <path d="M0 34 q8 -3 16 0 t16 0 t16 0 t16 0" stroke="#fff" stroke-width="1.6" fill="none"/>
    <path d="M14 64 q2 -12 0 -18 M20 64 q-3 -10 1 -16 M48 64 q3 -11 -1 -17" stroke="#5fd13a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="52" r="2.2" fill="none" stroke="#fff" stroke-opacity=".85"/>
    <circle cx="39" cy="54" r="1.4" fill="none" stroke="#fff" stroke-opacity=".85"/>
  </g>
  <circle cx="32" cy="32" r="30" fill="none" stroke="#0a4a96" stroke-width="1.5"/>
  <circle cx="32" cy="32" r="28.5" fill="none" stroke="#fff" stroke-opacity=".5"/>
  <ellipse cx="32" cy="17" rx="20" ry="11" fill="url(#gloss)"/>
</svg>`);

const glossBlue = 'linear-gradient(180deg, #b9ecff 0%, #5cc6f7 47%, #0d8fe3 53%, #35c1ff 100%)';
const glossGreen = 'linear-gradient(180deg, #e6ffbc 0%, #95e24e 47%, #4db417 53%, #8be842 100%)';

// the three window buttons in the title bar
const winButtons = () =>
  h('div', { display: 'flex', gap: 4 }, [
    ...[
      h('div', { display: 'flex', width: 12, height: 2, marginTop: 8, backgroundColor: '#2b5f92' }),
      h('div', { display: 'flex', width: 12, height: 10, border: '2px solid #2b5f92', borderTopWidth: 3 }),
    ].map((icon) =>
      h(
        'div',
        { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 24, borderRadius: 5, border: '1px solid #7fb2dc', backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #e3f1fc 48%, #cfe6f8 52%, #eef7ff 100%)' },
        icon,
      ),
    ),
    h(
      'div',
      { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 46, height: 24, borderRadius: 5, border: '1px solid #8e2414', backgroundImage: 'linear-gradient(180deg, #f6a493 0%, #e0563c 48%, #c8341c 52%, #e66a48 100%)', color: '#fff', fontSize: 16, fontWeight: 700 },
      '×',
    ),
  ]);

export const GET: APIRoute = async ({ props, site }) => {
  const card = props.card as Card;
  const host = site ? site.host + (import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '')) : '';
  const isHome = !card.image;
  const long = card.title.length;
  const titleSize = isHome ? 64 : long > 60 ? 36 : long > 34 ? 44 : long > 20 ? 52 : 62;
  const textLen = long > 60 ? 95 : long > 34 ? 120 : 150;

  const picture = card.image
    ? h(
        'div',
        { display: 'flex', padding: 6, borderRadius: 14, backgroundColor: '#ffffff', border: '1px solid #9cc8ec', boxShadow: '0 14px 28px rgba(0, 70, 150, 0.28)' },
        h('img', { width: 528, height: 297, borderRadius: 9, objectFit: 'cover' }, undefined, {
          src: `data:image/jpeg;base64,${readFileSync(join(process.cwd(), 'public', card.image)).toString('base64')}`,
          width: 528,
          height: 297,
        }),
      )
    : h('div', { display: 'flex', width: 540, justifyContent: 'center' }, h('img', { width: 300, height: 300 }, undefined, { src: orb(300), width: 300, height: 300 }));

  const tree = h(
    'div',
    { width: 1200, height: 630, display: 'flex', position: 'relative', fontFamily: 'Inter', color: '#0b3560' },
    [
      h('img', { position: 'absolute', left: 0, top: 0, width: 1200, height: 630 }, undefined, { src: scene, width: 1200, height: 630 }),
      // the glass window
      h(
        'div',
        {
          position: 'absolute',
          left: 48,
          top: 44,
          width: 1104,
          height: 482,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 16,
          border: '2px solid rgba(255, 255, 255, 0.95)',
          backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(246,251,255,0.93) 50%, rgba(232,245,255,0.92) 100%)',
          boxShadow: '0 22px 50px rgba(0, 50, 120, 0.35), inset 0 0 0 1px rgba(120, 190, 240, 0.7)',
          overflow: 'hidden',
        },
        [
          // title bar
          h(
            'div',
            {
              display: 'flex',
              alignItems: 'center',
              height: 50,
              paddingLeft: 16,
              paddingRight: 10,
              borderBottom: '1px solid rgba(120, 180, 230, 0.6)',
              backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #eef8ff 48%, #d9eefe 52%, #eaf6ff 100%)',
            },
            [
              h('img', { width: 26, height: 26, marginRight: 12 }, undefined, { src: orb(26), width: 26, height: 26 }),
              h('div', { display: 'flex', flex: 1, fontSize: 19, fontWeight: 600, color: '#1d4f82' }, isHome ? 'Portfolio' : card.title),
              winButtons(),
            ],
          ),
          // body
          h('div', { display: 'flex', flex: 1, alignItems: 'center', paddingLeft: 44, paddingRight: 36 }, [
            h('div', { display: 'flex', flexDirection: 'column', width: 470, marginRight: 30 }, [
              h(
                'div',
                { display: 'flex', alignSelf: 'flex-start', alignItems: 'center', height: 34, paddingLeft: 16, paddingRight: 18, marginBottom: 22, borderRadius: 17, border: `1px solid ${card.green ? '#3f9a12' : '#0a6fc4'}`, backgroundImage: card.green ? glossGreen : glossBlue, color: '#ffffff', fontSize: 17, fontWeight: 700, textShadow: '0 1px 2px rgba(0, 40, 90, 0.45)' },
                card.kicker,
              ),
              h('div', { display: 'flex', fontSize: titleSize, fontWeight: 600, lineHeight: 1.08, letterSpacing: -1, color: '#0a4f9e', marginBottom: 20 }, card.title),
              h('div', { display: 'flex', fontSize: 23, lineHeight: 1.45, color: '#2f5f8c' }, clip(card.text, textLen)),
            ]),
            picture,
          ]),
        ],
      ),
      // name and address on a glossy pill over the meadow
      h(
        'div',
        { position: 'absolute', left: 48, bottom: 22, display: 'flex', alignItems: 'center', height: 40, paddingLeft: 18, paddingRight: 20, borderRadius: 20, border: '1px solid rgba(255, 255, 255, 0.95)', backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(240,249,255,0.85) 48%, rgba(215,238,255,0.8) 52%, rgba(240,249,255,0.9) 100%)', boxShadow: '0 6px 14px rgba(0, 60, 20, 0.25)', fontSize: 18, fontWeight: 600, color: '#1d4f82' },
        host ? `${name}  ·  ${host}` : name,
      ),
    ],
  );

  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
