---
title: FamilyFriend
subtitle: Censoring toxic speech in audio, offline, with voice cloning
summary: Censors toxic speech in audio, fully offline, with a beep, a milder word, or an LLM rewrite spoken again in the speaker's own cloned voice.
category: ai
year: '2026'
tags: [Python, Speech recognition, Voice cloning, Whisper, Qwen2.5, unbiased-toxic-roberta, F5-TTS]
repo: https://github.com/Goldenkiuren/FamilyFriend
image: /images/familyfriend.jpg
imageAlt: The FamilyFriend viewer with a clip censored three ways, each with its own waveform and censored transcript
order: 2
---

## The idea

Can you censor a recording without listening through it again and editing every word by hand? FamilyFriend takes an audio file or a microphone recording and censors the toxic parts in one of three ways, from a simple beep to rewriting a hateful passage and saying it again in the speaker's own voice. It listens to English speech, and everything runs offline on your own machine with an NVIDIA GPU.

| Mode | What it does | Engine |
|---|---|---|
| Beep | Beeps over each profane word, fitted to where the word really starts and ends | Dictionary and DSP |
| Synonym clone | Swaps each profane word for a milder one and says the phrase again in the speaker's voice | Dictionary and F5-TTS |
| Contextual rewrite | Finds hateful or abusive sentences, rewrites them without the hate and says them again in the speaker's voice | unbiased-toxic-roberta, Qwen 2.5 and F5-TTS |

## The app

A local web viewer, in English or Portuguese. You drop an audio file or record from the mic, pick any mix of the three modes and press Censor it. Each mode gets a card with a player, a waveform with the edits marked, a download and the censored transcript.

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="600" poster="../../../video/familyfriend-demo.jpg" aria-label="A clip dropped into the FamilyFriend viewer, two words added to the word list, the clip censored three ways, two edits fixed by clicking, and the interface switched to Portuguese">
<source src="../../../video/familyfriend-demo.mp4" type="video/mp4" />
</video>
<figcaption>A real session with the real models. The model wait is sped up 3× and the rest 1.25×, and the clip is a made-up rant in F5-TTS's example voice.</figcaption>
</figure>

- **Your words.** Add words the dictionary lacks, choose what the synonym clone says instead, or mark words that should never be censored.
- **Fix by clicking.** Click a word in the transcript to censor or restore it, or click a rewrite to bring back what was said. Applying fixes usually takes a few seconds, since the transcript and analysis are reused.
- **All files.** One zip with the original, every censored version and a transcript per mode.

## An example

A short rant about a Wi-Fi router that keeps dying, censored by each mode. These are real outputs.

<div class="audio-example">
<div class="audio-item">
<p class="chat-label">Beep</p>
<audio controls preload="none" src="../../../audio/familyfriend-beep.mp3"></audio>
<p class="audio-note">The swear words are beeped. "Useless idiot" stays, since "idiot" isn't in the built-in dictionary.</p>
</div>
<div class="audio-item">
<p class="chat-label">Synonym clone</p>
<audio controls preload="none" src="../../../audio/familyfriend-clone.mp3"></audio>
<p class="audio-note">The swear words become "darn" and "lousy", spoken in the same voice.</p>
</div>
<div class="audio-item">
<p class="chat-label">Contextual rewrite</p>
<audio controls preload="none" src="../../../audio/familyfriend-rewrite.mp3"></audio>
<p class="audio-note">The rant becomes a calm remark that the Wi-Fi is often down but the router is reliable, and the insult turns into praise for the technician.</p>
</div>
</div>

## How it works

1. **Transcription.** faster-whisper `large-v3` gives word-level timestamps. Whisper gets a 16 kHz copy while all editing happens at the recording's own sample rate, so the output keeps its quality. Whisper also checks the language and shows a warning when the speech doesn't sound like English.
2. **Detection.** The beep and the synonym clone use a profanity dictionary that you can extend with your own words. The rewrite was made for hate speech, which doesn't always contain a curse word, so instead of a word list it scores the text on seven labels, like identity attacks, insults and threats, with `unbiased-toxic-roberta`, a RoBERTa model that Unitary fine-tuned to score toxic comments, and each label has its own sensitivity slider.
3. **Editing.** Only the toxic spans are touched. Cuts are placed where the speech naturally pauses, new speech is matched in loudness to what it replaces, and everything is spliced back with equal-power crossfades so the audio around it stays intact.
4. **Fixing.** Corrections made by clicking the transcript go straight back to the editing step, so only the changed audio is rendered again.

For the rewrite, words are grouped into phrases at pauses, and each phrase is scored as a whole and in overlapping windows of about ten words, so a short hateful span isn't diluted by a long sentence. Neighboring toxic phrases are merged into one passage, and Qwen2.5-3B rewrites it with the sentences around it as context. The rewrite is checked again by the dictionary and the toxicity model and retried if it is still toxic. F5-TTS then clones the voice from about six seconds of the passage itself. The models take turns on the GPU and wait in system memory, so the rewrite fits in about 11 GB of GPU memory.

## Results

On the 29-second clip from the video above, the beep covered 5 words, the synonym clone swapped 5 words and the rewrite replaced one passage.

| Run | Time |
|---|---|
| First job after the server starts, all three modes | 22 to 26 s |
| The same, with the model weights read from a cold disk | 70 s |
| Rendering again after a fix, beep only | under 0.1 s |
| Rendering again after a fix, beep and synonym clone | 4.3 s |

The rewrite works on whole sentences, so a mild swear word next to an insult is rewritten along with it, and in the demo four of the clip's six phrases became one cheerful passage. The beep and the synonym clone are the most predictable modes. A suite of 38 tests covers the word list, the transcript helpers, the audio splicing and the viewer's API with fake models, without a GPU.
