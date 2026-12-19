# Application architecture

## Current working tree

One Next.js App Router application serves the home page at `/`. The root layout and page use Server Components. There is no custom client component, API, persistence layer or global store.

| Location | Responsibility |
| --- | --- |
| [layout.tsx](../src/app/layout.tsx) | English document shell, static metadata, global stylesheet and generated `LayoutProps<"/">`. |
| [page.tsx](../src/app/page.tsx) | Composes the skip link, header, hero, about section, features, preview and footer. |
| [landing.tsx](../src/app/landing.tsx) | Exports Brand, Header, Features and CinemaPreview. Feature content lives alongside its renderer. |
| [globals.css](../src/app/globals.css) | Tailwind import, theme, responsive layout, focus, scrolling and theater illustration. |
| [public](../public) | The hero and theater screen share `/eclipse.jpg`. The favicon lives under `src/app`. |

Navigation uses fragment links. The preview CTA targets `#cinema` on the home page. The browser maintains the selected lighting radio. CSS matches the checked value through `.theater:has(+ fieldset ...)` and applies a hue filter. Moving the fieldset away from its adjacent sibling or changing the radio values can break this behavior. The seat rows are decorative spans.

## Proposed 3D boundary

Keep the page shell and explanatory content server-renderable. Isolate WebGL and camera input in a client component. Keep seat identifiers and geometry independent of the UI so a selection can drive both the information panel and the camera target. Keep per-frame camera motion inside the renderer.

The entry route, room model source and shared state design are undecided. Confirm these when implementing the relevant [phase](ROADMAP.md). No scene directory or 3D runtime exists yet.
