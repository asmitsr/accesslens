# AccessLens — Read anything, your way

**সবার জন্য পড়া সহজ · Reading for everyone**

AccessLens is a free accessibility companion for people with low vision, dyslexia, low literacy, or simply tired eyes. Paste any text or a website link and it becomes a calm, clean page you control — or a voice that reads it to you, word by word, in Bengali or English.

Built for **Code for Humanity** (social good / accessibility).

## What it does

### 1. Clean reading mode
- Paste text, fetch a website URL (readable text is extracted for you), open a `.txt` file, or load a one-tap sample (Bengali school notice, English news, Bengali story, difficult paragraph)
- Six colour themes: Paper, Plain white, Sepia, Dark, **High contrast (black/yellow)**, Soft blue-grey
- Fonts: DM Sans + Hind Siliguri, **Atkinson Hyperlegible** (designed for low vision), **Lexend** (dyslexia-friendly), Serif
- Sliders for text size (16–44px), line spacing, letter spacing (English), and line width
- Dyslexia-friendly spacing, bold text, bold-first-letters ("bionic") mode
- **Focus ruler** — a highlight band that follows your mouse/finger or ↑ ↓ keys so you never lose your line
- Copy, download as `.txt`, or print large

### 2. Listen — Bengali + English text-to-speech
- Uses your device's built-in voices (no API key, no cost, works offline once loaded)
- **Auto-picks a Bengali voice** when the text is Bengali; full voice picker otherwise
- Play / pause / stop, speed control (0.5×–2×)
- **Word-by-word highlighting** that follows the voice (boundary events, with a timed fallback for voices that don't report them) and auto-scrolls
- Click/tap **any word** to start listening from there

### 3. Understand it
- Reading time, word/sentence counts, difficulty level with a meter (reading-ease + grade for English, sentence-length analysis for Bengali), very-long-sentence warnings
- **Plain-language summary** generated on-device: picks the most important sentences and swaps hard words for plain ones ("utilization" → "use", "consequently" → "so"), lists the hard words, and can read the summary aloud

### 4. Accessibility checker — "Is your page open to everyone?"
Paste a page's HTML or give its URL. AccessLens runs 10 checks in your browser and returns a score out of 100 with plain-language fixes:

- Page language declared (`lang`) · page title · mobile viewport
- Image alt text · heading order (single `h1`, no skipped levels)
- Link wording ("click here" detection) · form labels · button text
- Colour contrast (WCAG ratio from inline styles, 4.5:1) and tiny text
- Landmarks (`main`/`nav`/…) · keyboard order (positive `tabindex`)

Includes one-tap "bad page" (scores ~23) and "good page" (scores 100) samples.

### Bengali-first typography
- Hind Siliguri for Bengali, DM Sans/Fraunces for English
- **Letter-spacing is always 0 for Bengali**, so যুক্তাক্ষর (conjuncts) never break apart
- Bengali is never rendered smaller than English (rendered ~6% larger at the same setting)
- Full Bengali interface toggle (বাংলা / EN)

### Private by design
Pasted text never leaves your device. History (last 8 readings) and settings live in `localStorage`. The only network calls are fetching a page you explicitly ask for (via free reader proxies) and loading Google Fonts.

### Keyboard accessible
Skip link, ARIA labels and live regions throughout, visible focus rings, and shortcuts: `Alt+P` play/pause, `Alt+S` stop, `Alt+R` ruler, `Alt++`/`Alt+-` text size, `↑`/`↓` move the ruler.

## Run it

It's a static site — no build step, no dependencies.

```bash
# any static server works, e.g.
npx serve .
# or just open index.html in a browser
```

## Tech

Vanilla HTML/CSS/JavaScript (no framework, no build), Web Speech API (`speechSynthesis`), `DOMParser` for extraction and checking, `localStorage` for history/settings, Google Fonts (Fraunces, DM Sans, Hind Siliguri, Lexend, Atkinson Hyperlegible). Deployed on Cloudflare Pages. 100% free tiers only.

## Notes & limits

- Voice quality depends on voices installed on the device/browser. On Android, Google Text-to-Speech includes Bengali; on desktop Chrome, Bengali voices may need to be installed in the OS.
- Some websites block fetching; in that case copy-paste always works, and the app says so plainly.
- The checker measures contrast from inline styles; colours defined only in external CSS files need a manual look (the app states this after a URL check).

## License

MIT — use it, fork it, put it in your school, library, or office.
