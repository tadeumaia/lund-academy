# Repository Guidelines

## Project Structure & Module Organization
This is a standalone Next.js app (`/src` only). Use the following structure for changes:
- `src/app`: Route handlers, page/layout files, and route metadata.
- `src/components`: Reusable UI sections and page blocks.
- `src/components/ui`: Primitive UI components.
- `src/hooks`: Shared React hooks.
- `src/lib`: Utility helpers.
- `src/styles`: Tailwind/global styles entrypoints.
- `public`: Static images, icons, and downloadable assets.

## Build, Test, and Development Commands
- `npm install`: install dependencies.
- `npm run dev`: start local dev server with Turbopack.
- `npm run build`: generate production build.
- `npm run start`: run the built app.
- `npm run lint`: run Next.js ESLint checks (`next lint`).
- `npm run postbuild`: generate sitemap after a successful build.
- `npm run clean`: remove `dist` artifacts.

## Coding Style & Naming Conventions
- Use TypeScript and React Server/Client components according to Next.js App Router conventions.
- Keep formatting with the repo config: Prettier (`singleQuote: true`, `semi: false`, Tailwind plugin) and ESLint (`next/core-web-vitals`).
- Prefer explicit named exports.
- Components: `PascalCase.tsx` (e.g., `Hero.tsx`, `CoursesCard.tsx`).
- Hooks: `camelCase` with `use` prefix (e.g., `use-toast.ts`).
- Route folders follow semantic slugs in Portuguese/English as existing paths under `src/app` (`/cursos/tf3060`).

## Testing Guidelines
- There is no test runner configured in this repository yet.
- Before any merge request, run:
  - `npm run lint`
  - `npm run build`
- If adding new features, include a short manual verification checklist in the PR (pages/screens tested and browsers).

## Commit & Pull Request Guidelines
- Existing history uses Conventional Commit style; continue with these prefixes:
  - `feat`, `fix`, `refactor`, `docs`, `chore`, `build`.
- Example: `feat: add hero section CTA variant for tf3060 landing`.
- PR descriptions should include: summary, what changed, and validation commands run.

## Security & Configuration Notes
- Keep environment secrets in `.env.local` (not committed).
- Avoid committing oversized binaries in `public` when possible; this repo already contains large files, so be intentional with assets and evaluate moving heavy files to CDN/storage if growth continues.
