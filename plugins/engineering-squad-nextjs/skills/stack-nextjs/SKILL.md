---
name: stack-nextjs
description: Next.js App Router and TypeScript full-stack web engineering standard covering architecture, security, UI, testing and tooling. Load before working on a component whose stack is "nextjs" in .claude/engineering-squad.json.
user-invocable: false
paths: "**/next.config.*, **/app/**/page.tsx, **/app/**/route.ts"
---

# Engineering Squad — Next.js

## 1. Scope and versions
This standard applies only to components explicitly identified as nextjs. If another pack is loaded, use its rules only for its own component. Pin the framework, TypeScript, compatible React and Node versions with the package manifest, lockfile and .nvmrc. Check the installed versions and official docs before choosing APIs. App Router is the default for new work; preserve Pages Router in existing apps unless migration is approved. Use strict TypeScript; no unapproved library or architecture migration.

## 2. Architecture and contracts
- app/ or src/app/ contains route composition, layouts, loading/error boundaries, Route Handlers and thin Server Actions. Business rules belong in features/*/application, domain contracts in features/*/domain and server repositories in features/*/infrastructure.
- Client UI never imports server modules, infrastructure or application services that hold secrets. Domain has no framework, I/O or React imports. Enforce dependency direction with the dependency-cruiser template and server-only boundaries.
- Server Components call application services directly instead of making HTTP calls to their own Route Handlers. External backend calls use a typed adapter with timeouts and explicit error mapping.
- Owned JSON APIs follow the standard envelope and camelCase, validate input, enforce auth per request and map domain errors centrally. Public endpoints require documented reasons.

## 3. Data, auth and safety
- Server Actions and Route Handlers are public attack surfaces: validate every request, authenticate/authorize by resource and tenant, use safe error responses. Never trust proxy/middleware checks alone.
- Keep secrets server-only; NEXT_PUBLIC_ is public. Session credentials use Secure, HttpOnly cookies with appropriate SameSite and expiry. Minimize DTOs crossing server/client boundaries.
- Explicit caching and invalidation: never share personalized data through persistent public caches. Confirm the installed version's caching defaults; do not mix version-specific APIs.
- All database queries parameterized; migrations numbered and never executed by the agent. Use transactions for multi-write invariants and stable database pagination.

## 4. UI and performance
- Server-render what does not require client interactivity. Use small client boundaries, semantic HTML, responsive design tokens, visible focus and keyboard access. Preserve existing design system.
- Use loading/error/not-found states, image sizing, font optimization and accurate metadata. Check reduced motion and hydration; no unnecessary dependencies or generic template redesign.

## 5. Testing and CI
- Unit-test domain/application and synchronous UI with Vitest and Testing Library. Test async Server Components, auth and route journeys using Playwright when appropriate. Mock external I/O; no production credentials.
- Test authorization failures, validation, cache isolation, data errors and regressions. Build must not depend on a production database or live API.
- CI mirrors component.json. Adapt commands for existing package managers/workspaces, keep lockfile installation immutable, and run all actual checks. Never substitute a passing placeholder script.

## 6. Tooling
New projects use pnpm with an exact `packageManager` version and committed `pnpm-lock.yaml`. Preserve the existing package manager and lockfile during adoption unless migration is explicitly approved.

| Purpose | Default command |
|---|---|
| Setup | pnpm install --frozen-lockfile |
| types | pnpm run typecheck |
| lint | pnpm run lint |
| layers | pnpm run layers |
| test | pnpm run test --run |
| build | pnpm run build |
| Audit | pnpm audit --prod |

Use Prettier and ESLint CLI with project config. Format/lint hooks are single-file only; keep slow checks in verify/CI. Use ESLint directly, not next lint on versions where it was removed.

## 7. Files in this skill
- ${CLAUDE_SKILL_DIR}/component.json — component configuration, forbidden patterns and skills.
- ${CLAUDE_SKILL_DIR}/reference/architecture.md — architecture rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/reference/routing-rendering.md — routing rendering rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/reference/api-data.md — api data rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/reference/auth-security.md — auth security rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/reference/design-accessibility.md — design accessibility rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/reference/testing.md — testing rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/reference/deploy.md — deploy rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/templates/ci-job.yml — component CI job.
- ${CLAUDE_SKILL_DIR}/templates/package.scripts.json — merge scripts with approval; never overwrite existing scripts blindly.
- ${CLAUDE_SKILL_DIR}/templates/eslint.config.mjs — version-sensitive lint example; merge existing config.
- ${CLAUDE_SKILL_DIR}/templates/.dependency-cruiser.cjs — architecture checks for the feature-layer layout.
- ${CLAUDE_SKILL_DIR}/templates/.nvmrc — default Node major; adjust to the installed framework's supported versions.
- ${CLAUDE_SKILL_DIR}/templates/.env.example — names/public placeholders only.
- ${CLAUDE_SKILL_DIR}/templates/vitest.config.example.ts — test runner example.
- ${CLAUDE_SKILL_DIR}/templates/Dockerfile and .dockerignore — optional deployment configuration; do not deploy.
