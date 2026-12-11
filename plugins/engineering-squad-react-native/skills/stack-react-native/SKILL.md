---
name: stack-react-native
description: React Native with Expo Router, TypeScript and native mobile engineering standard covering architecture, security, UI, testing and tooling. Load before working on a component whose stack is "react-native" in .claude/engineering-squad.json.
user-invocable: false
paths: "**/app.json, **/app.config.*, **/metro.config.*, **/eas.json"
---

# Engineering Squad — React Native + Expo

## 1. Scope and versions
This standard applies only to components explicitly identified as react-native. If another pack is loaded, use its rules only for its own component. Pin the framework, TypeScript, compatible React and Node versions with the package manifest, lockfile and .nvmrc. Check the installed versions and official docs before choosing APIs. Expo-managed/CNG projects with Expo Router are the default. Existing bare React Native projects require an explicit profile adaptation; do not install Expo or rewrite native projects automatically. Use strict TypeScript; no unapproved library or architecture migration.

## 2. Architecture and contracts
- app/ or src/app/ contains route wrappers and layouts. src/features/<feature> separates ui, application, domain and infrastructure. Shared UI, API and native adapters live in src/shared/.
- Domain has no Expo, React, network or storage dependencies. Application orchestrates ports; infrastructure implements them. UI consumes hooks/services, not direct storage or networking. Enforce imports via dependency-cruiser.
- Use Expo Router navigation; route parameters are untrusted. No navigation or platform APIs in domain logic.
- Consume typed API contracts and the standard envelope when the backend uses it. Keep backend authority for permissions and data; do not embed privileged operations in the app.

## 3. Data, auth and safety
- Use HTTPS in production. Central API adapter handles timeouts, cancellation, status/errors, refresh single-flight if supported and bounded retries only for safe/idempotent operations.
- Keep access tokens in memory where practical and persist necessary session credentials only in SecureStore on native. AsyncStorage is for non-sensitive data. EXPO_PUBLIC_ variables are public.
- Validate deep links and request permissions only when needed. Handle denied, revoked and restricted states. Logout clears credentials, private caches and queued user data.
- Offline queues require a declared product requirement, user isolation, stable idempotency keys and explicit conflict policy. Never present unsynced writes as confirmed.

## 4. UI and performance
- Use native components, safe-area handling, keyboard-aware layouts and meaningful accessibility roles, labels and states. Preserve the project's visual system and platform conventions.
- Use virtualized lists for long collections, stable keys and measured render optimization. Respect reduced motion, dynamic text and touch target guidance. Verify both platforms when available.

## 5. Testing and CI
- Use jest-expo and React Native Testing Library, with compatible versions. Tests live outside Expo Router's app tree. Test permissions, auth transitions, navigation, offline and failure paths; mock native modules at their boundaries.
- Test devices/emulators or Maestro for native flows. Expo Doctor and Android/iOS JS exports are CI checks, not native compilation or app-store deployment.
- CI mirrors component.json. Adapt commands for existing package managers/workspaces, keep lockfile installation immutable, and run all actual checks. Never substitute a passing placeholder script.

## 6. Tooling
New projects use pnpm with an exact `packageManager` version and committed `pnpm-lock.yaml`. Preserve the existing package manager and lockfile during adoption unless migration is explicitly approved. Check the installed Expo SDK's pnpm/Metro requirements and use a supported node linker; adapt only if needed.

| Purpose | Default command |
|---|---|
| Setup | pnpm install --frozen-lockfile |
| types | pnpm run typecheck |
| lint | pnpm run lint |
| layers | pnpm run layers |
| doctor | pnpm run doctor |
| test | pnpm run test --runInBand |
| bundle-android | pnpm run bundle:android |
| bundle-ios | pnpm run bundle:ios |
| Audit | pnpm audit --prod |

Use Prettier and ESLint CLI with project config. Format/lint hooks are single-file only; keep slow checks in verify/CI. Expo Doctor is a pinned development dependency in the default template; do not fetch latest unpinned tools in CI.

## 7. Files in this skill
- ${CLAUDE_SKILL_DIR}/component.json — component configuration, forbidden patterns and skills.
- ${CLAUDE_SKILL_DIR}/reference/architecture.md — architecture rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/reference/navigation-lifecycle.md — navigation lifecycle rules; load for the relevant task.
- ${CLAUDE_SKILL_DIR}/reference/api-offline.md — api offline rules; load for the relevant task.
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
- ${CLAUDE_SKILL_DIR}/templates/jest.config.example.cjs — test runner example.
- ${CLAUDE_SKILL_DIR}/templates/eas.example.json — optional deployment configuration; do not deploy.
