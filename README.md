# Lund Academy

Lund Academy is a Next.js marketing and conversion website for Lund program landing pages, event pages, and course content.

The app is in `src` and uses the App Router with a componentized structure for landing sections, course pages, and event flows.

## What’s in this repo

- `src/app`: Route pages and layouts.
  - `cursos/` for course pages
  - `eventos/` for event-specific pages and success states
  - `layout.tsx`, shared page shell and metadata
- `src/components`: Feature sections and reusable UI blocks.
- `src/components/ui`: Shared UI primitives.
- `src/hooks`: Reusable React hooks.
- `src/lib`: Utility functions.
- `src/styles`: Global/tailwind styling.
- `public`: Static assets such as course/event images and media.

## Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Useful scripts

- `npm run dev`: Start development server with Turbopack.
- `npm run build`: Build production output.
- `npm run start`: Run production server.
- `npm run lint`: Run ESLint checks.
- `npm run postbuild`: Generate sitemap (`next-sitemap`) after build.
- `npm run clean`: Remove `dist` if generated.

## Development notes

- React + TypeScript with Next.js 15 (App Router).
- Styling is managed with Tailwind CSS and custom global styles in `src/styles`.
- Keep marketing copy and sections in `src/components` and route grouping in `src/app`.

## Deployment

Use Vercel or any Next.js-compatible host and set production environment variables in your deployment platform.

## License

This repository contains a project derived from a licensed Tailwind UI template. Verify asset/license constraints before redistributing or creating derivative themes.
