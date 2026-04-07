# Storely AI

AI-powered Shopify store builder. React + TypeScript + Vite + Tailwind + Framer Motion + Zustand, with Claude (claude-sonnet-4-20250514) as the intelligence layer and `pretext` for pixel-accurate text measurement.

## Run in VS Code

```bash
npm install
npm run dev          # frontend on http://localhost:5173
ANTHROPIC_API_KEY=sk-... npm run server   # Claude proxy on :8787
```

Open the folder in VS Code and press F5, or use the integrated terminal.

## Highlights

- Onboarding wizard: Identity → Blueprint → Content → Design → Preview
- Live preview with desktop/mobile toggle and fluid hero typography sized via `pretext`
- AI Tools: Copywriter, Product Optimizer, SEO Auditor, Conversion Analyst, Brand Voice Trainer
- Plans: Free / Pro ($29) / Agency ($79). Free users can preview but **cannot publish to Shopify** until they upgrade
- Command palette (⌘K), glass-morphism UI, Framer Motion transitions
- Pretext-based text measurement, truncation, font fitting and constraint validation throughout

## Notes

- The Claude proxy gracefully stubs responses when `ANTHROPIC_API_KEY` is missing, so the UI is always usable.
- `pretext` is loaded dynamically with a canvas-based fallback so the app boots before `npm install`.
