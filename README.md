# VYRA

VYRA is an interactive 3D web project starting with a virtual cinema. The first experience will let visitors explore the room, choose a seat and see the screen from that seat.

The landing page previews the concept with three lighting choices. See the [roadmap](docs/ROADMAP.md) for what exists locally and what remains planned.

## Run locally

Use Node.js 22.13+ within the 22.x line or Node.js 24.x and pnpm 10.19.0. From the repository root run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) or the address printed by Next.js. Start with [src/app/page.tsx](src/app/page.tsx) for the home page.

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
