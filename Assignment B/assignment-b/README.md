# Vibecoding — Mood-based Music Generator

An interactive, local-first playground that turns your mood (text or emoji) into procedural music with vibey, animated visuals. Built with Next.js App Router, Tailwind CSS, and Framer Motion. No accounts, no servers—just your browser and WebAudio.

## What it does
- Detects a mood from your input (e.g., 😀 happy, 😌 calm, ⚡ energetic, 🎭 moody, 🌑 dark)
- Generates procedural notes and a subtle per-beat kick using the WebAudio API
- Animates a responsive, color-shifting UI that reflects your detected vibe
- Remembers your last mood and tempo with localStorage

## Why it was built
To demonstrate creative problem solving through “vibecoding”: combining UI motion, color, and sound to turn subjective feelings into playful, tangible output entirely on the client.

## How it demonstrates creativity
- Procedural music: scales, envelopes, and rhythmic accents change per mood
- Expressive visuals: animated halos and reactive elements echo the current vibe
- Local-first: no backend, optional offline usage after first load

## Tech stack
- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- WebAudio API

## Quick Start

Prerequisites: Node.js 18+ and npm.

```powershell
# from repo root
cd "c:\Users\sk\Desktop\Intership\Assignment B\assignment-b"
npm install
npm run dev
```

Then open http://localhost:3000.

## Build and Start (Production)
```powershell
cd "c:\Users\sk\Desktop\Intership\Assignment B\assignment-b"
npm run build
npm start
```

## Deploy to Vercel
1. Create a Vercel account and install the Vercel CLI (optional).
2. Push this project to a GitHub repo.
3. Import the repo in Vercel and select the `/assignment-b` folder as the project root.
4. Framework preset: Next.js. Build command: `next build`. Output: `.next` (defaults are fine).
5. After deployment, grab the live URL and update the root README link.

No environment variables required.

## Folder Structure
```
/assignment-b
  ├─ app/          # Next.js App Router pages
  ├─ public/       # (optional) static assets
  ├─ package.json
  ├─ tailwind.config.ts
  ├─ postcss.config.mjs
  ├─ next.config.mjs
  ├─ tsconfig.json
  └─ README.md
```

## Notes
- Audio starts on user interaction due to browser Autoplay policies—click Play first.
- Headphones recommended.
- This is educational and for vibes only. 🎶
