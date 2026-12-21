# LV Edits website

A React 18 single-page site built with TypeScript, Vite, and Tailwind CSS.

## Requirements

- Node.js 18 or newer
- npm

## Development

```sh
npm install
npm run dev
```

## Validation and production

```sh
npm run typecheck
npm run build
npm run preview
```

The production build is written to `dist/`. Deploy that directory with the hosting provider.

## Source layout

- `src/App.tsx` — page sections, portfolio, project previews, and enquiry form
- `src/main.tsx` — React entry point
- `src/index.css` — Tailwind directives and global styles
- `vite.config.ts` — Vite configuration
- `tsconfig*.json` — strict app and tooling type-check configuration

The enquiry form uses FormSubmit to deliver messages to LV Edits. The recipient must complete FormSubmit's one-time inbox activation before submissions can be delivered.
