# Vijitha Chandrasekhar — Developer Portfolio

Personal portfolio built with **Angular 19**, **TypeScript**, and **pure SCSS**, showcasing 5+ years of enterprise frontend and full-stack software engineering experience.

## Architecture Highlights
- **Angular 19 Standalone Components** with `ChangeDetectionStrategy.OnPush`
- **Signals (`signal`, `computed`, `effect`)** for synchronous UI state (skill category filtering, topic tabs, persistent Dark/Light theme switching, mobile menu state)
- **RxJS (`Subject`, `switchMap`, `timer`, `toSignal`)** for leak-free asynchronous clipboard feedback timers
- **Lazy Loading & Modern Routing** via `loadComponent`, `@defer (on viewport)`, `withComponentInputBinding()`, and dynamic `ViewportScroller.setOffset()`
- **WCAG 2.1 AA Accessibility** with semantic HTML5 landmarks, skip navigation link, `:focus-visible` outlines, and `>= 4.5:1` theme contrast

## Sections
1. **Home** — Introduction, experience summary, availability, and quick actions
2. **About Me** — Professional summary, key strengths, certifications, and education
3. **Technical Skills** — Filterable stack across Frontend, Backend, Databases, Cloud/DevOps, Testing, and Tools
4. **Professional Experience** — BONbLOC Technologies Private Limited timeline
5. **Featured Projects** — CarryEx & McLane Modernization OMS with lazy-loaded `/projects/:slug` case studies
6. **Technical Knowledge** — Deferred tabbed architecture & code snippets across Angular, RxJS, JavaScript, Java, REST APIs, and Auth
7. **Contact & Resume** — Email copy, LinkedIn, GitHub, and direct Resume PDF preview/download

## Local Development & Verification

```bash
npm install
npm start       # Serves locally at http://localhost:4200
npm run build   # Production bundle -> dist/vijitha-developer-portfolio/browser
npm test        # Runs Karma/Jasmine unit tests
```
