# Engineering Squad — Next.js

Optional stack pack; depends on engineering-squad core. Install with:

    /plugin install engineering-squad-nextjs@engineering-squad

Run /engineering-squad:adopt in an existing project or adopt new for a new project. Detects the next dependency, not just React. The Sonnet specialist is fullstack-nextjs. The core orchestrator assigns tasks using the component config.

## What it enforces
- App Router, narrow client boundaries, server-only data access and resource authorization.
- Strict TypeScript, typed API contracts, architecture checks, shared design tokens and accessibility.
- Tests, lint, production build; no live production dependencies.
- Stack-specific stop-check patterns, single-file formatting and same checks in local verification and CI.
- Optional deployment only, never performed by an agent.

## Setup contract
New projects use pnpm: commit `pnpm-lock.yaml`, pin the exact pnpm version in `packageManager`, and pin compatible Node in `.nvmrc`. Preserve existing npm/Yarn/Bun projects unless migration is approved. The adoption skill adapts to existing scripts/package manager and must install missing tooling only with approval. Template package scripts are examples, not an instruction to overwrite existing project files. Install compatible versions of TypeScript, ESLint, eslint-config-next, Vitest, Testing Library, vite-tsconfig-paths and @vitejs/plugin-react, Prettier, eslint-config-prettier and dependency-cruiser as needed. eslint_d is optional. Configure test files, layer paths and runner before enabling checks. Enable server-only and standalone Docker output only when appropriate.

## Commands
- /engineering-squad-nextjs:feature-nextjs
- /engineering-squad:verify
- /engineering-squad:doctor

## Recommended external skills
- vercel-labs/agent-skills@vercel-react-best-practices — React and Next.js rendering and performance guidance.
- anthropics/skills@frontend-design — Visual direction and coherent web interfaces.
- vercel-labs/agent-skills@web-design-guidelines — Review accessibility and web UX.
- anthropics/skills@webapp-testing — Browser verification for App Router pages and journeys.
Discover additional design skills via /engineering-squad:find-skill and approve each installation. No third-party skill is bundled.

## Official references
https://nextjs.org/docs/app
https://nextjs.org/docs/app/guides/data-security
https://nextjs.org/docs/app/guides/testing/vitest.

CI templates need a real adopted application and lockfile; the marketplace self-check validates the pack, not a built app.
