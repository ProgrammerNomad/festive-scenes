# Contributing

Run `npm ci`, `npm test` and `npm run demo`. Open demo/index.html after each rebuild. Use a branch and submit a pull request with a short description and light and dark screenshots.

## Where code lives

| Path | Responsibility |
| --- | --- |
| src/index.jsx | React components, demo controls and motion preferences |
| src/browser.jsx | Browser mount, update and cleanup API |
| src/scenes/Reactions.jsx | Pointer and tap animations |
| src/calendar.mjs | Browser-safe exports and scene resolution |
| src/calendar/ | Scene IDs, reviewed dates and the separate yearly calculator |
| src/scenes/festivals/ | Festival illustrations, shared shapes, horizons and movement |
| src/scenes/ | Seasonal landscapes, full-page effects, sleigh and winter village |
| examples/ | Standalone gallery |
| test/ | Calendar fixtures, render checks and catalog generation |
| build.mjs | ESM, CSS Modules and declaration output |

## Add a festival

1. Pick a stable ID and add its title and particle theme to src/calendar/festivalScenes.mjs. IDs also appear in TypeScript declarations.
2. Add original SVG artwork to Harvest, Heritage or Celebrations. Assign a landscape group in FestivalStage. Anchor artwork at the ground line and allow space for moving details and glows. Use local CSS Modules and respect reduced motion.
3. Add date rules in indiaFestivals.mjs when appropriate. Include sources, location, year and any regional differences in your pull request. Cover a future year and any same-day collisions.
4. Run `npm run catalog` and update the README count. Run `npm test` and rebuild the demo.
5. Check both themes at 320, 375, 768 and 1440 pixels. Look for clipped artwork, horizontal scroll, abrupt color changes and controls obscured by effects. Test reduced motion and tab visibility.

Keep promotions, tracking, branding, credentials and customer data out of the package. Only contribute work you have permission to distribute under the MIT license.

Run `npx playwright install chromium` once, then `npm run test:browser`. Set BROWSER_CHANNEL to msedge to use installed Edge. Set SCENE_SITE to a local Mobrilz profile preview URL for the optional site checks.

For the React regression tests run `npm test` with NODE_ENV unset and again with NODE_ENV set to production. The suite restores its original environment after testing invalid scene IDs.

## Framework smoke tests

From the repository root run npm pack. In test/frameworks run npm ci followed by npm install --no-save ../../nomadprogrammer-festive-scenes-0.2.0.tgz (adjust the filename for the version being tested). Run npm run build and npm test. Port 4569 must be available locally. The suite runs the packaged browser entry in five production builds, including SSR for Nuxt and SvelteKit. Set BROWSER_CHANNEL to msedge for installed Edge or install Playwright Chromium first.
