# Technology inventory

[package.json](../package.json) declares dependencies and scripts. [pnpm-lock.yaml](../pnpm-lock.yaml) records exact resolutions. The versions below reflect installed direct packages at inspection. Recheck both files after dependency changes.

| Area | Present |
| --- | --- |
| Runtime | Next.js 16.5.3, React and React DOM 19.3.1 |
| UI | Tailwind CSS and @tailwindcss/turbopack 4.3.3, lucide-react 1.94.0 |
| Types | TypeScript 5.9.3, Node 20 and React/React DOM 19 type declarations |
| Quality | ESLint 10.17.0, eslint-config-next 16.5.3, Prettier 3.10.3, prettier-plugin-tailwindcss 0.8.1 |
| Tooling | pnpm 10.19.0 pinned, Git with GitHub origin |

No repository Prettier config enables the Tailwind plugin explicitly. Node type declarations do not pin the runtime.

## Configuration

- [Next](../next.config.ts) enables Cache Components and partial prefetching. Turbopack processes CSS with the Tailwind loader. Theme configuration lives in CSS.
- [TypeScript](../tsconfig.json) uses strict mode, ES2017 target, bundler resolution, no emit and `@/*` mapped to `src/*`.
- [ESLint](../eslint.config.mjs) combines Next Core Web Vitals and TypeScript presets and excludes generated output.
- [pnpm workspace](../pnpm-workspace.yaml) lists sharp and unrs-resolver under ignoredBuiltDependencies. The lockfile has one root importer.

## Planned only

| Purpose | Intended tools |
| --- | --- |
| UI primitives and shared state | shadcn/ui, Zustand |
| Scene rendering | Three.js, React Three Fiber, Drei, WebGL 2 |
| Modeling and assets | Procedural modeling, Blender, GLB |
| Unit and browser tests | Vitest, Playwright |
| Deployment | Vercel |

No project configuration or source establishes these integrations. A transitive dependency, starter SVG or ignore entry is insufficient evidence of use. Deployment outside the repository is unverified.
