# Application architecture

## Current working tree

The App Router serves `/` and `/cinema`. Both page shells are Server Components. Only the cinema mounts a client-side renderer. There is no API, persistence layer or global application store.

| Location | Responsibility |
| --- | --- |
| [layout.tsx](../src/app/layout.tsx) | English document shell, static metadata, global stylesheet and generated `LayoutProps<"/">`. |
| [page.tsx](../src/app/page.tsx) | Composes the skip link, header, hero, about section, features, preview and footer. |
| [landing.tsx](../src/app/landing.tsx) | Exports Brand, Header, Features and CinemaPreview. Feature content lives alongside its renderer. |
| [globals.css](../src/app/globals.css) | Tailwind import, theme, responsive layout, focus, scrolling and theater illustration. |
| [public](../public) | The hero and theater screen share `/eclipse.jpg`. The favicon lives under `src/app`. |

The navigation link to `#cinema` retains the 2D preview. Enter Cinema 3D links open `/cinema` with prefetch disabled. The browser maintains the selected lighting radio. CSS matches the checked value through `.theater:has(+ fieldset ...)` and applies a hue filter. Moving the fieldset away from its adjacent sibling or changing the radio values can break this behavior. The seat rows are decorative spans.

## Cinema rendering

- [Cinema page](../src/app/cinema/page.tsx) owns route metadata. The session header links back to the home page.
- [CinemaExperience](../src/app/cinema/CinemaExperience.tsx) loads the canvas with server rendering disabled. Its error boundary offers an in-place retry that preserves the seat map and selection if initialization, asset loading or rendering fails. Context loss uses the same fallback.
- [CinemaCanvas](../src/app/cinema/CinemaCanvas.tsx) coordinates readiness, keyboard input and reset. React Three Fiber renders on demand with pixel ratio capped at 1.5. The loading overlay stays visible while the scene texture resolves.
- [Scene components](../src/app/cinema/components) separate the room, screen, lighting, instanced seats, camera controls and HTML overlay. Drei OrbitControls and the room camera bounds apply only in overview mode. Portrait layouts widen the vertical field of view.

## Seating and coordinates

[Cinema configuration](../src/app/cinema/cinema.config.ts) defines room dimensions in meters. Y points up. The screen faces +Z. Ten rising tiers run from row A at the front to J at the rear. Each row has eight seats on either side of the central aisle at X = 0. IDs run from A1 through J16 in increasing X order per row.

[SeatPlaceholders](../src/app/cinema/components/SeatPlaceholders.tsx) renders five instanced parts per seat across 160 positions. Each position is a floor anchor. A seated viewpoint uses a separate eye offset so future GLB model origins can change independently. The same generator supplies the row label and seat number.

## Seat selection data

The [movie and screening fixtures](../src/app/cinema/data/movies.ts) define fixed local availability per screening. [Pricing](../src/app/cinema/data/pricing.ts) sets whole VND amounts and the premium block. [Seat mapping](../src/app/cinema/lib/seats.ts) adds a price category to each anchor and derives one status per seat. Occupancy takes priority over selection.

The [selection reducer](../src/app/cinema/lib/selection.ts) stores the screening ID, ordered selected IDs and preview ID. Adding a seat makes it the preview. Removing the preview chooses the most recently selected remaining seat, or null for overview. Changing screenings clears selection. [Ticket calculations](../src/app/cinema/lib/booking.ts) count only seats with selected status.

[CinemaSession](../src/app/cinema/CinemaSession.tsx) owns the [selection hook](../src/app/cinema/hooks/useSeatSelection.ts) above both views. The default view combines screening details (a selector only for multiple screenings), [2D seat map](../src/app/cinema/components/SeatMap.tsx) and [ticket summary](../src/app/cinema/components/BookingSummary.tsx). The map uses native buttons, a single Tab stop and [keyboard navigation](../src/app/cinema/lib/navigation.ts) in row order. Occupied seats remain discoverable with arrow keys.

## Seat viewpoints

[LiveView](../src/app/cinema/components/LiveView.tsx) keeps a single Canvas mounted in overview when no seat is selected. It sits beside the map on desktop and above it on narrow screens. Ticket rows switch the active viewpoint when multiple seats are selected. Expanding resizes the Canvas and makes the rest of the session inert. The expanded toolbar switches between seats and overview without changing the tickets. Exit with Seat map or Escape. Reloading starts a new session.

[Camera calculations](../src/app/cinema/lib/camera.ts) place the eye at the seat X, 1.18 m above its tier and 0.09 m toward the screen from its Z anchor. Initial yaw and pitch aim at the screen center. For a given viewport all seats share the same field of view, preserving the effect of distance.

[CameraRig](../src/app/cinema/components/CameraRig.tsx) disables orbit input while seated or moving. Drag and keyboard input change yaw and pitch only. Viewpoint transitions interpolate from the current pose, lifting above backrests, and request frames only while moving. Reduced motion switches viewpoints immediately.
