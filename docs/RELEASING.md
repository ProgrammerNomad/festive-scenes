# Release checklist

1. Check the package name, version, GitHub remote, license and rights to all assets. Check npm ownership with `npm whoami` and `npm view @nomadprogrammer/festive-scenes`. A missing listing does not reserve the name.
2. Run `npm ci`, `npm test`, `npm run test:browser` and `npm audit`. Review the gallery in light and dark modes.
3. Update CHANGELOG.md and package.json for the release. Keep package-lock.json in sync. Run `npm pack --dry-run` to inspect the file list, then `npm pack`.
4. Follow the [framework test instructions](../CONTRIBUTING.md#framework-smoke-tests) with the packed archive. Install it into a separate React project and verify the stylesheet, overlays, SSR and calendar imports. Use a fresh filename or version for every changed archive to avoid stale lockfile integrity hashes.
5. Commit the reviewed release, push to GitHub and tag the version. Run `npm publish ./nomadprogrammer-festive-scenes-0.2.0.tgz --dry-run` with the actual archive name. Once approved, publish that same archive with `npm publish ./nomadprogrammer-festive-scenes-0.2.0.tgz --access public`.
6. Check `npm view @nomadprogrammer/festive-scenes@0.2.0 version`. In consuming apps replace the local dependency using `npm install --save-exact @nomadprogrammer/festive-scenes@0.2.0`. For consumers importing `/india`, also install `panchanga@^0.3.0`. Test a clean install, remove the old vendor archive and commit both dependency files. Update the installation section in README.md.

The npm release uses tag `npm-v0.2.0`. The earlier GitHub tags `v0.2.0` and `v0.2.1` identify unpublished builds.

The `prepack` hook runs the build, calendar and rendering tests before packaging. Run **Package checks** manually from GitHub Actions for Node 22 and 24 when hosted runners are available. Publication is manual.
