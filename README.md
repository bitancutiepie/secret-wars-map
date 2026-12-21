<p align="center">
  <img src=".github/assets/banner.svg" alt="Secret Wars: Royal Atlas of Battleworld banner" width="100%">
</p>

<p align="center">
  <b>Explore all 40 Battleworld domains, 62 character dossiers, and the road from Avengers: Doomsday on an interactive 3D globe.</b>
</p>

<p align="center">
  <img alt="React 18" src="https://img.shields.io/badge/React-18.3-22c58b?style=flat-square&logo=react&logoColor=white&labelColor=0e1319">
  <img alt="Three.js 0.172" src="https://img.shields.io/badge/Three.js-0.172-c9a45c?style=flat-square&logo=threedotjs&logoColor=white&labelColor=0e1319">
  <img alt="TypeScript 5.7" src="https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white&labelColor=0e1319">
  <img alt="Vite 6" src="https://img.shields.io/badge/Vite-6.1-e6c887?style=flat-square&logo=vite&logoColor=0e1319&labelColor=0e1319">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3.4-22c58b?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=0e1319">
</p>

<p align="center">
  <a href="#preview">Preview</a> ·
  <a href="#features">Features</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#data-and-assets">Data &amp; assets</a>
</p>

<img src=".github/assets/divider.svg" alt="" width="100%">

## What this is

An interactive 3D atlas of **Battleworld** from Jonathan Hickman's 2015 *Secret Wars* comic event, built for MCU viewers stepping out of *Avengers: Doomsday* (December 2026) and comic readers who want the whole map in one place. Every domain, character, faction route, and MCU tie-in lives locally inside the app with zero external API keys required.

<p align="center">
  <img src=".github/assets/stats.svg" alt="40 domains, 4 landmarks, 62 characters, 28 MCU bridge entries, 26 reading items, 102 local assets" width="100%">
</p>

## Features

<p align="center">
  <img src=".github/assets/feature-globe.svg" width="32%" alt="3D Voronoi Battleworld globe">
  <img src=".github/assets/feature-characters.svg" width="32%" alt="62 Character Dossiers">
  <img src=".github/assets/feature-bridge.svg" width="32%" alt="MCU Bridge and Codex">
</p>

- **Interactive 3D sphere**: Convex spherical Power-Voronoi partitioning (`1536×768` ID + SDF seam map) with GLSL bump relief, stitched antique-gold and emerald borders, Fresnel atmosphere, armillary rings, **The Shield** wall at `-32°`, orbiting **Knowhere**, and **The Sun** (Johnny Storm).
- **Three timeline phases**: Switch between *Final Incursion*, *God Emperor's Reign*, and *Siege of Doomstadt* to update globe lighting, seams, active phase notes, and faction arcs.
- **Complete character dossiers**: Browse a filterable **Characters Directory** (`62` figures) or click any character inside a domain, search result, or ally/rival link to open a full profile with portrait art, powers, bio, Phase I–III arcs, key issues, and domain fly-to chips.
- **Post-*Doomsday* MCU Bridge**: `28` side-by-side comparisons tagged strictly as **Verified MCU** (24), **Comic Canon** (2), or **Secret Wars Theory** (2).
- **Search and reading tracker**: `⌘K` / `Ctrl+K` fuzzy search across domains, characters, MCU actors, factions, and bridge entries, plus a `26`-item *Secret Wars* reading checklist saved in `localStorage` and a *1984 vs 2015* origin codex.
- **Muted-by-default soundscape**: Procedural Web Audio ambient organ/cosmic drone and subtle UI chimes with zero external audio files.

## Preview

<p align="center">
  <img src=".github/assets/preview-globe.png" alt="Battleworld 3D globe in God Emperor's Reign phase" width="49%">
  <img src=".github/assets/preview-dossier.png" alt="Doomstadt domain dossier open beside the 3D globe" width="49%">
</p>

<p align="center">
  <img src=".github/assets/preview-siege.png" alt="Siege of Doomstadt timeline phase with glowing rebel routes and southern Shield wall" width="80%">
</p>

<sub>Early captures of the Battleworld globe, Doomstadt dossier, and Siege phase.</sub>

### Sample comic-cover gallery framing

All `44` domains and landmarks use uniform `960×540` framing inside the dossier drawer: dark blurred backdrop, subtle drop shadow, and an antique-gold hairline border.

<p align="center">
  <img src="public/assets/domain-doomstadt.jpg" alt="Doomstadt comic gallery frame" width="24%">
  <img src="public/assets/domain-manhattan.jpg" alt="Manhattan comic gallery frame" width="24%">
  <img src="public/assets/domain-the-deadlands.jpg" alt="The Deadlands comic gallery frame" width="24%">
  <img src="public/assets/domain-weirdworld.jpg" alt="Weirdworld comic gallery frame" width="24%">
</p>

<img src=".github/assets/divider.svg" alt="" width="100%">

## Quick start

Requires **Node.js 18+**.

```bash
git clone https://github.com/bitancutiepie/secret-wars-map.git
cd secret-wars-map
npm install
npm run dev
```

Open the local URL Vite prints in your terminal (usually `http://localhost:5173`).

### Available scripts

| Command | Action |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run strict TypeScript check (`tsc --noEmit`) and build `dist/` |
| `npm run preview` | Serve the production build locally |

## Architecture

<p align="center">
  <img src=".github/assets/architecture.svg" alt="Data and asset flow into useAtlasStore, BattleworldGlobe, and Royal Atlas HUD" width="95%">
</p>

<details>
<summary><b>Repository structure</b></summary>

```text
secret-wars-map/
├── public/assets/
│   ├── battleworld-*.png      # 3 seamless 2048×1024 PBR maps (albedo, bump, emissive)
│   ├── domain-*.jpg           # 44 uniform 960×540 framed comic-cover vignettes
│   └── characters/*.jpg       # 55 top-cropped 400×480 character portraits
├── src/
│   ├── audio/soundscape.ts    # Procedural Web Audio drone & UI chimes
│   ├── components/
│   │   ├── globe/             # Three.js Voronoi map, GLSL shaders, landmarks, arcs
│   │   └── hud/               # Nav, docks, dossiers, directory, search, codex modals
│   ├── data/                  # Typed canon datasets (domains, characters, bridge, assets)
│   ├── state/useAtlasStore.ts # React Context store + localStorage reading progress
│   ├── types/atlas.ts         # Shared TypeScript interfaces
│   └── App.tsx                # Root composition & Escape/shortcut handling
└── .github/assets/            # Custom theme-adaptive README SVGs & screenshots
```

</details>

## Data and assets

| Dataset | File | Count |
|---|---|---|
| Surface domains & landmarks | `src/data/domains.ts` | 40 realms + 4 orbital landmarks |
| Character dossiers | `src/data/characters.ts` | 62 characters (55 local portraits, 7 monogram fallbacks) |
| Factions & 3D route arcs | `src/data/factions.ts` | 10 factions (uniform SVG heraldry), 42 arcs |
| Timeline phases | `src/data/timeline.ts` | 3 phases (`incursion`, `reign`, `siege`) |
| MCU-to-Comics bridge | `src/data/mcuBridge.ts` | 28 entries (`24` verified MCU, `2` comic canon, `2` theory) |
| Reading order checklist | `src/data/readingOrder.ts` | 26 curated items |
| 1984 Secret Wars codex | `src/data/origin1984.ts` | 7 era comparisons & 5 key moments |

### Credits & disclaimer

- Cover plates and character portraits were sourced from the OpenLibrary Covers API and Wikipedia/Wikimedia Commons (attribution listed inside `src/data/assets.ts`).
- Planetary surface maps (`battleworld-albedo.png`, `battleworld-bump.png`, `battleworld-emissive.png`) are seamless procedural 3D noise textures bundled locally.
- This is an unofficial, non-commercial fan reference project. Marvel Comics characters, stories, and artwork belong to Marvel Entertainment and The Walt Disney Company.
