# Delivery roadmap

This assessment covers the working tree inspected against commit `37cc1c4`. That commit contains the starter page. The landing page edits are local, including untracked `src/app/landing.tsx` and `public/eclipse.jpg`. A checkout of that commit alone will lack the preview.

| Phase | Status | Evidence or next milestone |
| --- | --- | --- |
| 01 · Project initialization | Established | App Router, strict TypeScript, Tailwind, ESLint, pnpm lockfile and Git remote exist. |
| 02 · UI/UX foundation | In progress | Local landing page includes navigation, hero, about, features, lighting preview and footer. Verify responsive layout and keyboard flow in a browser. |
| 03 · 3D environment | Planned | Render a cinema room with a screen and seats. Verify camera rotation, zoom and pan. |
| 04 · Seat interaction and camera | Planned | Select a seat, show its information and transition smoothly to its viewpoint. |
| 05 · Testing and optimization | Planned | Add automated coverage for the seat journey and profile scene loading and rendering on target devices. |
| 06 · AI agent workflow automation | Planned | Evaluate repeatable checks and human review handoffs. Written instructions alone do not automate them. |

The preview’s seat artwork and feature copy illustrate product intent. No seat can currently be selected. The [manual checks](DEVELOPMENT.md) cover the existing UI.

Update a phase when verifiable behavior changes. Record the evidence and remaining checks. Keep [MVP scope](PROJECT.md) independent of phase status.
