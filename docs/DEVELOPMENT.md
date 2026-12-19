# Development and verification

Follow the [quick start](../README.md) for installation. The suggested Node versions satisfy the installed Next.js, ESLint and Prettier plugin engine ranges. The project has no runtime version pin or required environment variables in the current source.

## Commands

Run from the repository root. The package scripts are `dev`, `test`, `lint`, `build` and `start`. Use `pnpm start` after a successful production build to serve it locally.

For application changes run

```sh
pnpm test
pnpm lint
pnpm exec next typegen
pnpm exec tsc --noEmit
pnpm build
```

On a clean checkout, generate Next.js route types before standalone TypeScript checks so the layout can resolve `LayoutProps`. The type generation step can be skipped when the generated types are current. Treat each result separately. [Cinema tests](../tests/cinema.test.mts) use Node’s built-in runner and TypeScript stripping. Use explicit file extensions for relative imports in modules loaded directly by Node. The suite checks seat identity, placement, availability, preview fallback and ticket totals. Browser tests and repository CI remain unconfigured.

## Landing page smoke check

1. Load `/` at narrow phone and desktop widths. Check the eclipse image, header, readable text, wrapping and horizontal overflow.
2. Tab from the page start. Activate the skip link, then check navigation, the Cinema 3D preview anchor and back-to-top targets. Check visible focus.
3. Change Ember, Ice and Violet by touch or click and with arrow keys. Check that the theater tint follows the selection. Verify reduced motion disables smooth scrolling.
4. Record viewport, browser, expected behavior and any failures. A successful build cannot establish visual correctness.

## Seat map smoke check

1. Open `/cinema`. Check the Solar Eclipse screening, rows A–J and the aisle between seats 8 and 9. At phone width, scroll the map sideways and check row labels stay visible.
2. Select A1 and E6. Expect two tickets totaling 210,000 ₫. Clicking occupied A3 must leave that total unchanged.
3. Tab into the map. Test arrows, Home, End, Space and Enter. Verify that occupied seats are announced and cannot be toggled.
4. Choose A1 in the ticket list. Expand the preview, switch to **Overview**, select E6 and return with **Seat map** or Escape. Check that the IDs and total persist. Remove A1 from the summary, then deselect E6 on the map. Expect zero tickets.

## Seat POV smoke check

1. Select A1. Verify the inline preview shows a close, oblique view from the left. Use the expand icon and verify the expanded view retains the same position.
2. Drag or use arrows to turn in place. Verify **Reset view** faces the screen. Wheel input should not move the camera while seated.
3. Return to the map and add J16. Expect a higher rear-right viewpoint with seats ahead. Switch between A1 and J16 using the viewpoint buttons. Verify prices remain unchanged.
4. Check rapid seat switches, reduced motion, portrait resizing, and return from overview. Deselect the active seat to check fallback, then remove the last seat and verify the overview returns.

## Cinema smoke check

1. Open **Enter Cinema 3D** from the landing page and expand the overview. Check the loading indicator, eclipse screen, tiered rows and central aisle. Resize between landscape and portrait.
2. Drag, scroll and right-drag to test rotation, zoom and pan. Try a one-finger drag, pinch and two-finger pan on a touch device. Check the camera stays inside the room.
3. Tab to the scene and use arrows, W/A/S/D and plus/minus. Activate **Reset view** after moving. Verify the centered rear view returns.
4. Exit and re-enter the cinema. Check for console errors and stale controls. Where possible, test without WebGL 2 and verify the seat map still works and **Retry 3D** preserves the selection.

## Review and handoff

Use `git status --short --branch`, `git diff --check` and a focused diff. Inspect new files separately because plain Git diffs omit untracked files. [Ignore rules](../.gitignore) cover dependencies, Next output, coverage, environment files, Vercel state and generated TypeScript files. Keep secrets and build output out of changes.

For documentation changes, resolve relative links from each file, compare commands to package scripts or local binaries, and confirm only intended files changed. Preserve the generated Next.js blocks in [AGENTS.md](../AGENTS.md).
