# VYRA agent guide

VYRA is a browser-based 3D project. Its first MVP is a virtual cinema. Keep changes within the assigned task. Human approval is required to expand MVP scope.

## Load only relevant context

- Product decisions and exclusions → [Project](docs/PROJECT.md)
- Phase and remaining work → [Roadmap](docs/ROADMAP.md)
- File ownership, rendering and data flow → [Architecture](docs/ARCHITECTURE.md)
- Dependencies and tooling → [Tech stack](docs/TECH_STACK.md)
- Setup and verification → [Development](docs/DEVELOPMENT.md)
- Implementation and review → [Coding standards](docs/CODING_STANDARDS.md)

## Working agreement

1. Check `git status --short --branch` and inspect affected files, including untracked work. Preserve unrelated edits. Distinguish local changes from committed behavior.
2. Use source, configuration and the lockfile for implementation facts. Use the human-approved brief for intent. Flag discrepancies. A roadmap entry alone does not authorize implementation or installation.
3. Follow the Next.js instructions below before coding. Use pnpm. Keep changes focused and avoid new dependencies unless needed for the task.
4. Validate the affected behavior using the development guide. For documentation alone, check links, paths, commands and the diff. Report failures and skipped checks accurately.
5. Update the relevant guide when facts change. Summarize changes, evidence and unresolved decisions for the next human or agent. Do not commit or push without explicit approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
