<div align="center">

![banner](https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,100:6C5CE7&height=180&section=header&text=Neo-Brutalist%20Portfolio&fontColor=ffffff&fontSize=44&desc=Paste%20a%20resume.%20Get%20a%20brutalist%20mobile%20portfolio.&descSize=16&descAlignY=72)

**A React Native app that turns a pasted resume into a structured, editable, brutalist portfolio using an LLM behind a rate-limited serverless proxy.**

![React Native](https://img.shields.io/badge/React_Native-0.83-6C5CE7?style=flat-square&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-55-6C5CE7?style=flat-square&logo=expo&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-serverless-6C5CE7?style=flat-square&logo=nodedotjs&logoColor=white)
![OpenRouter](https://img.shields.io/badge/LLM-OpenRouter-6C5CE7?style=flat-square&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-6C5CE7?style=flat-square)
[![CI](https://github.com/DheerajKhush/neo-brutalist-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/DheerajKhush/neo-brutalist-portfolio/actions/workflows/ci.yml)

</div>

## Why

Resume templates are boring and every portfolio builder wants you to fill in forms. This app takes unstructured resume text, has an LLM map it to a fixed JSON schema, and renders it in a loud neo-brutalist design (4px black borders, zero radius, hard offset shadows) that you can rearrange, edit in place and re-theme.

The LLM key is never shipped in the app. The client calls a small serverless proxy that holds the key, validates input and rate-limits callers.

## Features

- **Resume to JSON:** paste any raw text; the LLM returns `name`, `role`, `bio` and dynamic `sections[]` (Experience, Education, Skills, and so on) with optional headline, subheadline and body per item.
- **Drag-and-drop sections:** reorder portfolio sections with `react-native-draggable-flatlist`.
- **Inline editing:** edit any text on the generated portfolio directly.
- **Theme editor:** bottom drawer with multiple color themes, including a dark one.
- **Secure LLM access:** `api/generate.js` keeps `OPENROUTER_API_KEY` server-side, caps input at 12,000 characters, rate-limits per IP (5 requests/minute per warm instance) and validates the response shape.
- **Tested proxy:** 8 `node:test` cases run in CI.

The share screen is currently a UI mock (no hosted public link yet); see the roadmap.

<p align="center">
  <img src="./mockups/input/screen.png" alt="Input" width="150"/>
  <img src="./mockups/processing/screen.png" alt="Processing" width="150"/>
  <img src="./mockups/portfolio/screen.png" alt="Portfolio" width="150"/>
  <img src="./mockups/editor/screen.png" alt="Editor" width="150"/>
  <img src="./mockups/share/screen.png" alt="Share" width="150"/>
</p>

<sub>Screens were designed in Stitch (HTML/Tailwind mockups in `mockups/`) and implemented natively in React Native. A demo recording is tracked in [docs/DEMO.md](docs/DEMO.md).</sub>

## Tech stack

| Layer | Choice |
|---|---|
| App | React Native, Expo, React Navigation |
| Interaction | Reanimated, Gesture Handler, Draggable FlatList |
| Type | Space Grotesk, IBM Plex Mono |
| Backend | Node.js serverless function (Vercel style) + local dev server |
| LLM | OpenRouter (`openai/gpt-4o-mini` by default, configurable) |
| Tests / CI | `node:test`, GitHub Actions |

## Architecture

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#6C5CE7','primaryTextColor':'#fff','lineColor':'#6C5CE7'}}}%%
flowchart LR
  A[Pasted resume] --> B[Expo app]
  B -->|POST portfolioData| C[api/generate proxy]
  C -->|validate + rate limit| D[OpenRouter LLM]
  D -->|JSON schema| C
  C -->|checked JSON| B
  B --> E[Themed renderer + editor]
```

The system prompt lives in `server/prompt.js`, so clients cannot change it. `server/core.js` holds the pure, unit-tested logic (validation, limiter, payload, response check).

## Getting started

Prerequisites: Node 20+, an [OpenRouter](https://openrouter.ai) API key, Expo Go or an emulator.

```bash
npm install
cp .env.example .env.local       # set OPENROUTER_API_KEY (server-side only)
npm run proxy                    # terminal 1: proxy on http://localhost:3000
npx expo start --clear           # terminal 2
```

On an Android emulator set `EXPO_PUBLIC_API_URL=http://10.0.2.2:3000/api/generate`; on a physical device use your machine's LAN IP.

To deploy the proxy, import the repo into Vercel and set `OPENROUTER_API_KEY` in the project environment. Point `EXPO_PUBLIC_API_URL` at the deployed `/api/generate`. Only `EXPO_PUBLIC_API_URL` (a URL, not a secret) goes into the app.

## Scripts

| Command | Purpose |
|---|---|
| `npm start` | Start Expo dev server |
| `npm run android` / `ios` / `web` | Start Expo for a platform |
| `npm run proxy` | Run the generate proxy locally |
| `npm test` | Run proxy unit tests |

## Roadmap

- [x] LLM proxy with rate limiting; no key in the client bundle
- [x] CI running tests
- [ ] Real share/publish flow (hosted portfolio link)
- [ ] Persist generated portfolios on device
- [ ] Shared-store rate limiting (Upstash/Redis) for multi-instance deploys
- [ ] Demo GIF in `docs/`

## License

MIT, see [LICENSE](LICENSE).

---
Built by [Dheeraj Khushalani](https://github.com/DheerajKhush) · [LinkedIn](https://www.linkedin.com/in/dheeraj-khushalani) · [Medium](https://medium.com/@dheerajkhushalani2000)
