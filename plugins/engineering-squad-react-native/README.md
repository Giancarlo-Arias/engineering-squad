# Engineering Squad — React Native + Expo

Optional stack pack; depends on engineering-squad core. Install with:

    /plugin install engineering-squad-react-native@engineering-squad

Run /engineering-squad:adopt in an existing project or adopt new for a new project. Detects expo or react-native before generic React/Node; the default templates target Expo and bare native apps require explicit adaptation. The Sonnet specialist is mobile-react-native. The core orchestrator assigns tasks using the component config.

## What it enforces
- Expo Router, feature boundaries, native storage, permission and lifecycle handling.
- Strict TypeScript, typed API contracts, architecture checks, shared design tokens and accessibility.
- Tests, lint, Expo Doctor and Android/iOS JS bundles; no live production dependencies.
- Stack-specific stop-check patterns, single-file formatting and same checks in local verification and CI.
- Optional deployment only, never performed by an agent.

## Setup contract
New projects use pnpm: commit `pnpm-lock.yaml`, pin the exact pnpm version in `packageManager`, and pin compatible Node in `.nvmrc`. Preserve existing npm/Yarn/Bun projects unless migration is approved. The adoption skill adapts to existing scripts/package manager and must install missing tooling only with approval. Template package scripts are examples, not an instruction to overwrite existing project files. Install compatible versions of TypeScript, ESLint, eslint-config-expo, expo-doctor, jest-expo, Jest and React Native Testing Library, Prettier, eslint-config-prettier and dependency-cruiser as needed. eslint_d is optional. Configure test files, layer paths and runner before enabling checks. Use Expo SDK-compatible native dependencies and SecureStore when auth requires it. Metro health is not device QA; native builds and EAS are not run by default.

## Commands
- /engineering-squad-react-native:feature-react-native
- /engineering-squad:verify
- /engineering-squad:doctor

## Recommended external skills
- vercel-labs/agent-skills@vercel-react-best-practices — Applicable React rendering and composition patterns.
Discover additional design skills via /engineering-squad:find-skill and approve each installation. No third-party skill is bundled.

## Official references
https://docs.expo.dev/
https://docs.expo.dev/develop/unit-testing/
https://docs.expo.dev/versions/latest/sdk/securestore/.

CI templates need a real adopted application and lockfile; the marketplace self-check validates the pack, not a built app.
