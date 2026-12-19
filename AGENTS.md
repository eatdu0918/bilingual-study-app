# AGENTS.md

## Cursor Cloud specific instructions

This repo is a single client-side SPA: **`bilingual-study-app`** — a Vite + React 19 + TypeScript app for learning English/Japanese (Korean UI). All user data (XP, level, vocabulary) persists in the browser's `localStorage` via Zustand `persist`. There is **no backend server and no database** in this repo.

### Services

- **Vite dev server** (the only service needed for normal development): `npm run dev` → serves on `http://localhost:5173`. This is the whole product. Most pages (Dashboard, Vocabulary, Flashcards) work with no external dependencies.
- **Ollama LLM** (optional, only for AI pages): the AI-powered pages (AI Chat, Quiz, Roleplay, Level Test) call an Ollama server directly from the browser at `http://localhost:11434` using model `qwen2.5:7b` (see `src/services/aiService.ts`). Ollama is **not** started by the update script. To use AI pages, start Ollama and pull the model. The repo's `docker-compose.yml` provides Ollama + Open WebUI, but its `ollama` service declares an NVIDIA GPU reservation (`deploy.resources.reservations`) that will fail to start on a machine without an NVIDIA GPU + Docker GPU toolkit — remove/comment that block (or run Ollama natively) on CPU-only machines. Ollama must allow the Vite origin via `OLLAMA_ORIGINS=*` (already set in the compose file) or browser calls fail with CORS/`Failed to connect to AI server`.

### Commands (defined in `package.json`)

- Install deps: `npm ci`
- Dev: `npm run dev`
- Lint: `npm run lint`
- Build: `npm run build` (runs `tsc -b && vite build`)
- Preview production build: `npm run preview`
- There is **no test framework / test script** configured.

### Gotchas

- `npm run lint` currently reports pre-existing errors in the app source (in `AIChatPage.tsx` and `FlashcardPage.tsx`) that are unrelated to environment setup. Lint runs fine; the errors are in committed code.
- The Vite dev server binds to localhost only (no `--host`). Use `http://localhost:5173`.
- Data is stored in browser `localStorage` (keys like `bilingual-vocab-storage`); to reset app state, clear site data in the browser.
