---
name: feature-react-native
description: Scaffold a complete React Native + Expo feature with contract, architecture, UI, security and tests.
argument-hint: "<FeatureName> <short description>"
disable-model-invocation: true
---

Create the feature: **$ARGUMENTS**.

1. Read profile/config, find the target react-native component and existing reference feature. If ambiguous, ask; in unattended mode record a conservative decision.
2. Use engineering-squad-react-native:mobile-react-native. Show contract, permissions, affected routes, file list, states, migration or native permission requirements, and test plan. Wait for approval unless unattended.
3. Implement domain DTOs/ports → application services → API/native adapters → feature hooks and native UI → route wrappers → tests. Reuse shared primitives. Do not invent missing endpoints or mock production flows.
4. Run every configured component check. Fix failures and repeat. Invoke engineering-squad:reviewer; security review when auth/data/config changes.
5. Verify native UI with an available emulator/device or an approved Maestro test flow; record unavailable native verification as pending. Only use the core browser QA agent for a declared web target.
6. Report actual results, file list, contract, review findings and pending checks. Never deploy or publish.
