# Kartik Raut — 8-Bit Worlds AI Engineer Portfolio

**Live Site:** [https://portfolio-o52j.vercel.app/](https://portfolio-o52j.vercel.app/)

A retro 8-bit / 16-bit Fantasy & Sci-Fi pixel-art portfolio for **Kartik Raut** (AI Engineer — GenAI, LLM Agents, RAG, Python Backend), built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and a Web Audio API chiptune SFX engine.

## Features
- **Dual 8-Bit Worlds Theme:** Toggle between **Night / Sci-Fi** and **Day / Fantasy Sunset** modes right in the top HUD bar, with custom cross-fading pixel art hero backdrops.
- **Retro Chiptune Sound Effects (Default Muted):** Lightweight Web Audio API hover/click/coin/warp SFX with a dedicated HUD mute toggle (always muted on initial load).
- **Top 8 Ranked Projects (Quest Board):** Filterable `S-RANK`, `A-RANK`, and `B-RANK` project cards with bespoke pixel-art biome banners for the top 3 flagship projects (`DeskMind`, `CloudEdge`, `Documentation Analyzer`) linked directly to GitHub, Vercel demos, and Hugging Face.
- **Live Server-Side GitHub Telemetry:** Cached hourly (`next: { revalidate: 3600 }`) via Next.js Server Components with optional `GITHUB_TOKEN` support — zero client rate-limit exhaustion and clean fallback handling.
- **LinkedIn & Guild Portal:** Branded LinkedIn & GitHub profile cards, custom 8-bit OpenGraph preview card for LinkedIn sharing, one-click Copy Email button, and Resume PDF link.
- **Privacy First:** Personal phone number is intentionally excluded from public `content/` JSON and UI, enforced by `npm run validate:content`.
- **Single Source of Truth:** All portfolio content lives in strictly typed JSON files under `content/`.

## Tech Stack
- Next.js 16 (App Router) & React 19
- TypeScript 5
- Tailwind CSS v4 (`Press Start 2P`, `Geist`, `Geist Mono`)
- Lucide React & custom pixel SVG icons
- Web Audio API (zero external audio files)

## Local Development
```bash
npm install
npm run validate:content
npm run dev
```

Visit `http://localhost:3000`.

### Optional Environment Variable
Create `.env.local` with a read-only GitHub token to raise API rate limits:
```bash
GITHUB_TOKEN=your_github_token_here
```

## Scripts
- `npm run dev` — Start dev server
- `npm run validate:content` — Validate all `content/*.json` files and privacy check
- `npm run lint` — Run ESLint
- `npm run build` — Production build

## Contact
- [LinkedIn](https://www.linkedin.com/in/kartik-raut-155186203)
- [GitHub](https://github.com/KartikRaut09)
- [Hugging Face](https://huggingface.co/kartikraut09)
- [Email](mailto:kartikrautsr12@gmail.com)
