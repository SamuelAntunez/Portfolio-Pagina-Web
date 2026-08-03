# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal web portfolio for Samuel, a Full Stack Junior developer — a public showcase of projects, stack, experience, formación, and contact, plus a downloadable CV. Spanish-language, statically prerendered, deployed on Vercel.

## Commands

- `npm start` — dev server (`ng serve`), http://localhost:4200/
- `npm run build` — production build
- `npm run watch` — dev-config build with `--watch`
- `npm test` — unit tests via Vitest (`@angular/build:unit-test`, not Karma). Only one spec exists today: `src/app/app.spec.ts`.
- `node scripts/set-env.mjs` — **must run before build**; generates the gitignored `src/environments/environment.ts` from `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`. Without it the build fails (missing environment file). `vercel.json`'s `buildCommand` already chains this: `node scripts/set-env.mjs && npm run build`.
- `npm run serve:ssr:Portafolio` — runs the Node SSR bundle locally (`node dist/Portafolio/server/server.mjs`). Not what production actually serves (see Architecture).
- CV PDF generation (standalone Puppeteer scripts, not wired to npm): `node scripts/generate-cv.mjs`, `generate-cv-en.mjs`, `generate-cv-1page.mjs`, `generate-cv-1page-en.mjs`. Each hardcodes the CV content inline and writes a PDF into `public/`. Edit the script itself to change CV content, then re-run it.

## Architecture

- Angular 22, all components `standalone: true`, bootstrapped via `bootstrapApplication` in `src/main.ts`. Not zoneless (no `provideZonelessChangeDetection()`).
- SSR is configured (`src/server.ts`, `src/main.server.ts`) but `src/app/app.routes.server.ts` sets every route (`'**'`) to `RenderMode.Prerender`, so the app is effectively **SSG**. `vercel.json` deploys only `dist/Portafolio/browser` (static output) — the SSR server build is not what's live. Any code touching `window`/`document` must be guarded with `isPlatformBrowser` or it breaks prerendering.
- **Content is data-driven, no backend/HTTP/CMS**: all copy lives in typed consts under `src/app/data/*.ts` (`about.data.ts`, `experience.data.ts`, `formacion.data.ts`, `proyectos.data.ts`, `social.data.ts`, `stack.data.ts`). Editing site content means editing these files, not components. `proyectos.data.ts` also defines label/color lookup maps (`tipoLabels`, `tipoClasses`, `categoriaLabels`, `categoriaColors`) keyed by union types; `ProyectoCategoria` extends `StackCategory` from `stack.data.ts`.
- Routes (`src/app/app.routes.ts`) are all lazy-loaded via `loadComponent`, and page components are `export default class` (e.g. `HomePage`). Route paths are Spanish: `''`, `sobre-mi`, `portafolio`, `experiencia`, `formacion`, `contacto`.
- Theming: `src/app/services/theme.service.ts` holds a `signal` for dark mode, applies `.dark` on `document.documentElement` via `effect()`, and persists to `localStorage`. Pairs with Tailwind 4's CSS-first config in `src/styles.css` (`@custom-variant dark`, oklch CSS vars `--color-base-*`, `--color-primary`, `--color-secondary`). There is no `tailwind.config.js`.
- `src/app/services/email.service.ts` sends the contact form via EmailJS: lazy `import('@emailjs/browser')`, browser-only, throttles to one send per 60s and throws a custom `RateLimitError` past that.
- Templates are mixed: most components use inline `template:` strings (e.g. `timeline`, `home-cta`, `proyectos-slider`); only `navbar`, `footer`, `stack-grid`, `home`, and `app` use separate `.html` files.
- Spanish-only site, no i18n framework. The only English content is the separate English CV PDF (`generate-cv-en.mjs` / `generate-cv-1page-en.mjs`).

## Conventions

Condensed from `AGENTS.md` (the original Spanish source of these rules):

- Native control flow (`@if`, `@for`, `@switch`), not `*ngIf`/`*ngFor`.
- Prefer Signals (`signal`/`computed`/`effect`) over RxJS where reasonable.
- `inject()` over constructor DI. (Known exception: `email.service.ts` still uses `@Inject(PLATFORM_ID)` in its constructor — don't chase it, but don't copy it either.)
- `input()` / `input.required()` / `output()` over `@Input()`/`@Output()` decorators.
- Tailwind utility classes directly in markup, mobile-first (`sm:`/`md:`/`lg:`/`xl:`), dark mode via `dark:`; avoid custom CSS.
- Identifiers (variables, functions, components) in English; user-visible content in Spanish.
- Prettier: `printWidth: 100`, `singleQuote: true`. `tsconfig.json` does **not** set `strict`, but does enable `noPropertyAccessFromIndexSignature` and `noImplicitReturns`.
- Production bundle budgets (`angular.json`): 500kB warn / 1MB error initial.

## Skills

Utilizaremos la skill de /frontend-design cada vez que queramos modificar la interfaz de usuario