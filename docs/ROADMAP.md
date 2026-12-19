# Delivery roadmap

The landing page is tracked in commit `badfedf`. The working tree now includes the Cinema 3D foundation.

| Phase | Status | Evidence or next milestone |
| --- | --- | --- |
| 01 · Project initialization | Established | App Router, strict TypeScript, Tailwind, ESLint, pnpm lockfile and Git remote exist. |
| 02 · UI/UX foundation | In progress | Landing page includes navigation, hero, about, features, lighting preview and footer. Verify responsive layout and keyboard flow in a browser. |
| 03 · 3D environment | Foundation implemented | `/cinema` renders a procedural room, screen, 160 placeholder seats and orbit controls. GLB seat models remain planned. |
| 04 · Seat interaction and camera | Seat POV implemented | Select seats on the map, compare live viewpoints, look around from a fixed seat or switch to the overview. |
| 05 · Testing and optimization | Initial unit tests | Seat data, keyboard navigation and camera sight lines have Node tests. Browser coverage and rendering profiles remain planned. |
| 06 · AI agent workflow automation | Planned | Evaluate repeatable checks and human review handoffs. Written instructions alone do not automate them. |

Seat selection is available on the cinema map. The landing illustration and 3D seats remain decorative. The [manual checks](DEVELOPMENT.md) cover the existing UI.

Update a phase when verifiable behavior changes. Record the evidence and remaining checks. Keep [MVP scope](PROJECT.md) independent of phase status.
