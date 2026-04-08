# AGENTS.md

## Developer Commands

```bash
npm run dev     # Start dev server
npm run build   # Build for production
npm run preview # Preview production build
```

## Tech Stack

- React 19 + Vite 5
- No TypeScript
- No test framework (Jest/Vitest not configured)
- No ESLint configured
- Portuguese-language landing page

## Key Files

- Entry: `src/main.jsx` → `src/App.jsx`
- Styles: `src/index.css` (contains all CSS including glassmorphism, animations, responsive designs)
- Floating lines: `src/components/FloatingLines/FloatingLines.jsx` (WebGL with three.js)
- Theme stored in localStorage (`theme`: 'light' or 'dark')

## External Dependencies

- Feather Icons: loaded from CDN in `index.html`
- Fonts: Google Fonts (Inter, Outfit)
- Video: hosted at `https://licred.com/wp-content/uploads/2024/11/LICRED.mp4`
- Form submission: POST to `https://webhookn8n.ntwsaas.app.br/webhook/whatspagina`

## Available Skills

```json
".agents/skills/frontend-design/SKILL.md"
".agents/skills/awwwards-landing-page/SKILL.md"
".agents/skills/mobile-performance-optimization/SKILL.md"
```

Reference these skills for design, animation, and mobile optimization guidance.

## Notes

- Mobile breakpoint: 768px (detected in JS)
- Form posts JSON with fields: `nome`, `whatsapp`, `mensagem`
- Theme toggle persists to localStorage