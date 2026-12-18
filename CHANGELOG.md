# Changelog

## 0.2.1

- `panchanga` is now an optional peer dependency used only by `/india`. Installing the package no longer pulls it in. Run `npm install panchanga@^0.3.0` if you import the yearly calculator.
- Unknown IDs throw in development React builds. Production React and the standalone browser entry clear the scene and recover on the next valid update.
- Added a `./package.json` export, a top level `types` entry, `typesVersions` and `engines`. Declarations now resolve under the `bundler`, `node16` and classic `node` TypeScript settings.
- The built bundle imports `./calendar.js` relatively instead of resolving the package by its own name, which fixes Jest and older bundlers.
- Removed `dist/browser.css`, a byte for byte duplicate of `index.css` that `exports` never exposed. Import `/styles.css` with any entry, including `/browser`.
- Builds now clean only the package’s own `dist`, and the bundled `examples/browser.html` resolves its paths inside the published package.

## 0.2.0

- Added FestivalScenes, the optional FestivalPreview picker, and a browser module for Vue, Nuxt, Angular, Svelte, SvelteKit and plain JavaScript.
- Added pointer and tap reactions with reduced motion support. Set interactive to false to disable reactions.
- Added independent controls for the demo, full-page effects, theme and visibility. Existing FestivalFooter and FestivalEffects imports still work.
- Added [framework examples](docs/FRAMEWORKS.md) and automated browser tests for mobile and desktop layouts.

## 0.1.1

- Expanded the npm guide with scene examples, theme behavior and TypeScript usage. Added homepage and issue links. The runtime is unchanged.

## 0.1.0

- Added React festival footers and optional full-page effects with light and dark themes.
- Added a scene catalog, a standalone gallery and an India calendar with a separate annual calculator.
- Added TypeScript declarations, reduced motion handling and SSR checks.
