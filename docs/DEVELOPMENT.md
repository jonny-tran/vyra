# Development and verification

Follow the [quick start](../README.md) for installation. The suggested Node versions satisfy the installed Next.js, ESLint and Prettier plugin engine ranges. The project has no runtime version pin or required environment variables in the current source.

## Commands

Run from the repository root. The package scripts are `dev`, `lint`, `build` and `start`. Use `pnpm start` after a successful production build to serve it locally.

For application changes run

```sh
pnpm lint
pnpm exec next typegen
pnpm exec tsc --noEmit
pnpm build
```

On a clean checkout, generate Next.js route types before standalone TypeScript checks so the layout can resolve `LayoutProps`. The type generation step can be skipped when the generated types are current. Treat each result separately. There is no test script, test suite, configured runner or repository CI workflow.

## Landing page smoke check

1. Load `/` at narrow phone and desktop widths. Check the eclipse image, header, readable text, wrapping and horizontal overflow.
2. Tab from the page start. Activate the skip link, then check navigation, preview CTA and back-to-top targets. Check visible focus.
3. Change Ember, Ice and Violet by touch or click and with arrow keys. Check that the theater tint follows the selection. Verify reduced motion disables smooth scrolling.
4. Record viewport, browser, expected behavior and any failures. A successful build cannot establish visual correctness.

## Review and handoff

Use `git status --short --branch`, `git diff --check` and a focused diff. Inspect new files separately because plain Git diffs omit untracked files. [Ignore rules](../.gitignore) cover dependencies, Next output, coverage, environment files, Vercel state and generated TypeScript files. Keep secrets and build output out of changes.

For documentation changes, resolve relative links from each file, compare commands to package scripts or local binaries, and confirm only intended files changed. Preserve the generated Next.js blocks in [AGENTS.md](../AGENTS.md).
