# TalkTast!c — Speaking English Community Website

**Where Talks Turn Fantastic** · *Voice Chats, Diverse Topics, Endless Fun!*

A zero-build static web platform for **Speaking English Community**'s weekly **TalkTastic** sessions (held every **Saturday, 20:15 – 21:15 WIB / UTC+7** on **Google Meet**).

## What's Inside

- `site/` — Publish-ready static website (< 420 KB total, zero Node/npm build step required):
  - `index.html`, `styles.css`, `config.js`, `_headers`
  - `data/topics-official.js` — 31 official TalkTastic topics (`#0`–`#27`) with Bahasa Indonesia vocabulary flashcards, IPA, tips, and speaking starters
  - `data/topics-fresh.js` — 10 fresh weekly decks (`#28`–`#37`) tailored for Indonesian learners + custom topic templates
  - `js/card-exporter.js` — Exports crisp `1920×1080` Theme Card PNGs matching the official template
  - `js/app.js` — Live WIB countdown, Google Calendar invite generator, topic/question customizer, 3D flashcards with Web Speech API audio & SRS progress, quick quiz, cheat sheet, archive search, and Google Meet Host Mode with speaker timer
  - `assets/` — Brand logos (`talktastic-logo.webp`, `sec-logo.webp`)
- `.gitignore` excludes `Theme Card - TT.pdf` (33.8 MB) so the GitHub repository stays fast and well under Cloudflare Pages limits.

## 1. Community & Weekly Google Meet Links

- **WhatsApp Group** is pre-configured in [`site/config.js`](site/config.js).
- Because the **Google Meet link rotates every week**, `googleMeet` is left blank by default so clicking **Join Saturday Meet** guides learners straight to the WhatsApp group (where the fresh Meet link is dropped right before 20:15 WIB).
- If a host wants to pin a temporary Meet link for tonight's session in their own browser, they can click **⚙ Volunteer Setup** in the footer or inside the Join Meet modal.

## 2. Preview Locally

Open `site/index.html` directly in your browser, or serve it with Python:

```powershell
python -m http.server 8000 --directory c:\Projects\TalkTastic\site
```

Then visit `http://localhost:8000`.

## 3. Publish via GitHub + Cloudflare Pages (`.pages.dev`)

1. Push this repository to GitHub.
2. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your GitHub repository and configure:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `site`
4. Click **Save and Deploy** — every push to `main` publishes automatically.
