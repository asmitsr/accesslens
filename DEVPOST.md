# Devpost submission — AccessLens (Code for Humanity)

> Deadline: 15 Jan 2027, 18:00 Dhaka. Needs: demo video (max 3 min) + public GitHub repo.
> Suggested repo name: `accesslens` · Suggested tagline: "Paste anything. Read it your way. Or just listen."

## Project name
AccessLens

## Tagline (elevator pitch, ≤200 chars)
A free reading companion for low vision, dyslexia and low literacy: any text or web page becomes large, calm, listenable Bengali/English — plus a plain-language summary and an accessibility checker.

## Inspiration
Most of the internet is designed for young eyes, fast readers, and English. A school notice in small print, a government page full of grey text, a news article buried in pop-ups — for a grandparent with low vision, a student with dyslexia, or a new reader in Bangladesh, these are locked doors. Existing reader tools are usually English-only, account-walled, or paid, and Bengali text is often rendered broken — letter-spacing that tears যুক্তাক্ষর (conjunct letters) apart, or Bengali set smaller than the English around it.

AccessLens starts from a simple belief: **the reader should control the page, not the other way around.** One free page, no sign-up, Bengali and English treated as equals, that turns anything into something you can actually read — or hear.

## What it does
- **Clean reading mode** — paste text, paste a website link (readable text is fetched and cleaned), open a .txt file, or tap a sample. Six themes including true high-contrast black/yellow, low-vision (Atkinson Hyperlegible) and dyslexia-friendly (Lexend) fonts, sliders for size/spacing/width, dyslexia spacing, bold-first-letters mode, and a **focus ruler** that follows your finger/mouse or arrow keys line by line.
- **Listen in Bengali or English** — device text-to-speech with automatic Bengali-voice selection, speed control, play/pause/stop, **word-by-word highlighting** synced to the voice with auto-scroll, and click-any-word-to-start-there.
- **Understand it** — reading time, difficulty meter, long-sentence warnings, and an on-device **plain-language summary** that picks the key sentences, swaps hard words for plain ones, lists the hard words, and can read the summary aloud.
- **Accessibility checker** — paste HTML or a URL and get a score out of 100 from 10 checks (alt text, heading order, "click here" links, form labels, page language, title, viewport, WCAG contrast ratio, landmarks, keyboard order), each failure explained in plain words with a concrete fix. Built for schools, offices and small shops who want their pages open to everyone but can't hire an auditor.
- **Bengali-first typography** — Hind Siliguri, letter-spacing locked to 0 for Bengali so conjuncts never break, Bengali never smaller than English, full বাংলা/EN interface toggle.
- **Private** — pasted text never leaves the device; history and settings live in localStorage. Keyboard shortcuts, skip link, ARIA labels and live regions throughout — the tool itself practices what it checks.

## How we built it
Deliberately boring, dependable tech so it works on a cheap Android phone with no build step: vanilla HTML/CSS/JavaScript, the Web Speech API for voices, `DOMParser` for article extraction and for the checker, `localStorage` for history/settings, Google Fonts, and Cloudflare Pages hosting — all free tiers, no API keys, no backend to go down. URL fetching uses free CORS-enabled reader proxies with a graceful "copy-paste always works" fallback. Word highlighting uses speech boundary events with a timed-estimate fallback for voices that don't emit them. The design is an editorial paper-and-ink style (cream, deep teal, amber; Fraunces + DM Sans + Hind Siliguri) chosen to feel like a printed book, not a tech dashboard.

## Challenges we ran into
- **Bengali rendering correctness**: generic "accessibility" letter-spacing destroys Bengali conjuncts, so spacing controls apply to English only and Bengali is pinned to 0 — verified in computed styles during testing.
- **Word highlighting across voices**: many TTS voices never fire boundary events, so we built a character-rate estimator that keeps the highlight moving and yields the moment real boundary events arrive.
- **Fetching arbitrary pages from the browser** without a backend: CORS blocks most direct fetches, so we chain free reader proxies and parse both HTML and reader-markdown, with honest error messages instead of silent failure.
- **A checker that's honest**: measuring real WCAG contrast ratios from inline styles, and clearly stating the limit (external CSS) rather than pretending to audit what we can't see.
- **Voice assignment robustness**: a single bad voice object can throw and kill speech entirely; we hardened that path after headless testing caught it.

## Accomplishments that we're proud of
- A complete, working end-to-end tool — reader, voice, summary, checker — in one static page with zero accounts, zero cost, and zero data collection.
- Bengali treated as a first-class reading language: correct conjuncts, larger optical size, automatic Bengali voice, Bengali UI.
- The checker gives a school or shop owner a score and fixes they can act on the same day (our deliberately-bad sample scores 23/100; the good sample scores 100).
- Tested headlessly at desktop and 390px mobile: 42 automated checks covering samples, themes, sliders, ruler, summary simplification, checker scoring, history/settings persistence, language toggle, keyboard shortcuts, and a stubbed-voice TTS pipeline (auto-pick, sentence chunking, moving highlight, pause/stop, click-word) — all passing, no console errors, no horizontal overflow.

## What we learned
Accessibility is mostly about giving control back: size, spacing, colour, speed, and the choice to listen instead of read. Small typographic decisions (never letter-space Bengali; never set it smaller) matter more than big features. And plain language is an accessibility feature — in the summary, in the checker fixes, and in error messages that tell you what to do next.

## What's next for AccessLens
- Photo/screenshot OCR so printed notices and textbook pages can be read aloud
- More languages of the region (Assamese, Hindi, Urdu) with the same script-correct typography rules
- A browser extension / bookmarklet: one tap on any page opens it in AccessLens
- Checker upgrades: external-CSS contrast via computed styles, tap-target size, and a printable fix report for schools/offices
- Offline PWA install so it lives on the home screen like an app

## Built with
HTML, CSS, JavaScript, Web Speech API, DOMParser, localStorage, Google Fonts (Fraunces, DM Sans, Hind Siliguri, Lexend, Atkinson Hyperlegible), Cloudflare Pages

## Try it / links (fill before submitting)
- Live demo: https://accesslens-eld.pages.dev
- GitHub: <REPO_URL>
- Demo video: <VIDEO_URL>

---

# 3-minute demo video script (timestamps)

Record on a phone or desktop screen capture, voice-over in English (add Bengali subtitles if time). Keep total ≤ 2:55.

**0:00–0:15 — The problem (hook)**
Screen: a cluttered, small-text web page / dense notice, zoomed out.
VO: "This is how most of the internet looks if you have low vision, dyslexia, or you're still learning to read. Small, grey, crowded — and usually not in your language. AccessLens fixes that in one tap."

**0:15–0:35 — Paste & clean**
Screen: open AccessLens, tap Samples → "স্কুলের নোটিশ" (school notice). Clean Bengali text appears large in the reading area.
VO: "Paste any text, a website link, or tap a sample. Instantly it's a calm, clean page — Bengali rendered correctly, conjuncts intact, never smaller than English."

**0:35–1:00 — Make it comfortable**
Screen: drag text-size slider bigger, switch theme to High contrast, turn on Focus ruler, move it down the lines; toggle dyslexia spacing.
VO: "The reader controls the page: size, spacing, colour — even true black-and-yellow high contrast. The focus ruler keeps your place, line by line."

**1:00–1:35 — Listen, word by word**
Screen: press the big play button. Bengali voice reads; each word highlights and auto-scrolls. Tap a word mid-text to jump there. Drag speed to 0.7×, then 1.3×.
VO: "Or don't read at all — listen. AccessLens picks a Bengali voice automatically, highlights every word as it's spoken, and lets you tap any word to start from there. Speed is yours too."

**1:35–2:00 — Understand it**
Screen: load "A difficult paragraph" sample, show difficulty meter, tap Plain-language summary; hard words become plain words. Tap "Listen to summary".
VO: "Hard text? It tells you how difficult it is, then rewrites the main points in plain words — and reads that summary aloud."

**2:00–2:35 — Checker**
Screen: scroll to "Is your page open to everyone?", tap "Try a bad page" → score 23 with fix list. Tap "Try a good page" → 100.
VO: "And for the people who make pages — schools, offices, shops — paste your HTML or link and get a score out of a hundred, with plain fixes: missing image descriptions, 'click here' links, contrast that fails. Twenty-three… to one hundred."

**2:35–2:55 — Close**
Screen: toggle interface to বাংলা, show history/settings saved, end on hero: "Paste anything. Read it your way. Or just listen."
VO: "No account. Nothing leaves your device. Free for everyone, in Bengali and English. AccessLens — because reading is for everyone."

Recording tips: use a device with a Bengali voice installed (Android Google TTS) for the 1:00 segment; record at 1080p landscape or 9:16 if the form allows; keep cursor/taps slow and deliberate; burn in captions if possible — it is, after all, an accessibility video.
