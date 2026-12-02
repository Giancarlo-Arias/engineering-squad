---
name: feature-nextjs
description: Scaffold a complete Next.js feature with contract, architecture, UI, security and tests.
argument-hint: "<FeatureName> <short description>"
disable-model-invocation: true
---

Create the feature: **$ARGUMENTS**.

1. Read profile/config, find the target nextjs component and existing reference feature. If ambiguous, ask; in unattended mode record a conservative decision.
2. Use engineering-squad-nextjs:fullstack-nextjs. Show contract, permissions, affected routes, file list, states, migration or native permission requirements, and test plan. Wait for approval unless unattended.
3. Implement domain DTOs/ports → application services → server-only infrastructure → thin Route Handlers/Server Actions → server page and client islands → tests. Reuse shared primitives. Do not invent missing endpoints or mock production flows.
4. Run every configured component check. Fix failures and repeat. Invoke engineering-squad:reviewer; security review when auth/data/config changes.
5. Use core qa for browser verification where UI changed.
6. Report actual results, file list, contract, review findings and pending checks. Never deploy or publish.
