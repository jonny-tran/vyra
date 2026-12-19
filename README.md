# VYRA

VYRA is a browser-based 3D project starting with a virtual cinema. Choose **Enter Cinema 3D** to select seats for a mock screening and compare simulated ticket prices. Selecting a seat opens a live 3D view at seated eye height. Choose **Full view** to expand it. Use the seat menu to compare selected seats or switch to **Overview**. **Seat map** returns to the map with your selection intact.

## Run locally

Use Node.js 22.13+ within the 22.x line or Node.js 24.x and pnpm 10.19.0. From the repository root run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) or the address printed by Next.js. Start with [src/app/page.tsx](src/app/page.tsx) for the home page. The [cinema route](src/app/cinema/page.tsx) runs at [localhost:3000/cinema](http://localhost:3000/cinema) and opens a 2D map. Use Tab to enter the map, arrows to move and Space or Enter to toggle a seat. The 3D views require WebGL 2.

From a seat, drag or use the arrow keys to look around. **Reset view** turns you back toward the screen. Pan and zoom are disabled to keep the viewpoint at the seat.

With no seats selected, choose **3D overview** to explore the room. Drag to rotate, scroll to zoom and right-drag to pan. On touch screens, use one finger to rotate and two to pinch or pan. With the scene focused, use W/A/S/D to rotate, +/− to zoom and arrow keys to pan. **Reset view** restores the overview.

## Documentation

| Question | Guide |
| --- | --- |
| What belongs in the MVP? | [Project](docs/PROJECT.md) |
| Which phases have started? | [Roadmap](docs/ROADMAP.md) |
| How does the app render? | [Architecture](docs/ARCHITECTURE.md) |
| Which tools are installed? | [Tech stack](docs/TECH_STACK.md) |
| How do I run checks? | [Development](docs/DEVELOPMENT.md) |
| How should I structure a change? | [Coding standards](docs/CODING_STANDARDS.md) |
| How should an agent work here? | [Agent instructions](AGENTS.md) |
