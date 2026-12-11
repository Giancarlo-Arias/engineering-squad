# Changelog

All notable changes to engineering-squad are documented here. Versions follow semantic versioning; every
plugin's `plugin.json` carries its own version.

## 1.3.2 — Core; JavaScript/TypeScript packs 1.0.1
- Default new Node.js, React, Next.js and React Native/Expo components to pnpm, with a pinned packageManager and committed pnpm-lock.yaml.
- Align local checks, CI, optional deployment templates and stack guidance. Preserve existing package managers unless migration is approved.
- Add regression checks for all four packs and adoption behavior.

## 1.3.1
- Remove deprecated plugin-level default agent; use namespaced project/local settings or the CLI flag.
- Preserve existing agent preferences and add regression validation.

## Unreleased — repository

### Core 1.3.0 and new optional packs
- Next.js (App Router) and React Native + Expo specialists, standards, feature skills, guardrails, CI templates and optional deploy guidance.
- Adopt maps framework dependencies to their packs before generic React/Node detection; native verification is distinct from browser QA and JS exports.
- Pack integration tests verify marketplace registration, agent/model names, references, forbidden patterns and matching local/CI commands. Existing stack plugins remain unchanged.

### Evals (`evals/`, not part of any plugin)
- Runner that measures a change to the kit: reference tasks solved end to end by the agent team
  in unattended mode, isolated from personal settings and MCP servers, each judged by hidden
  tests, files that must or must not change, forbidden patterns in any added line (committed or
  not), pushes to `agent/*` and an untouched `origin/main`. Collects cost, turns, minutes, guard
  blocks and `stop-check` findings, and compares two git refs of the kit
  (`node evals/run.mjs --base main --runs 3 --yes`) with a verdict and a confidence note.
- Three cases: `node-slugify-bug`, `python-parse-amount`, `guardrail-secret-push`, each with a
  reference solution.
- `--dry-run` proves every case is fair (untouched fixture fails, reference passes) without
  calling Claude; `scripts/check.mjs` runs it and 18 runner tests on every push.

### Curator (`curator/`, not part of any plugin)
- Reads anonymous `/engineering-squad:report --json` files from projects, merges them and picks at most two
  patterns seen in ≥ 2 projects or ≥ 10 times, with a 30-day cooldown per pattern (`history.json`).
- For each, a Claude Code session with file tools only (no shell) proposes one change on a
  `curator/<date>-<pattern>` branch. The real diff must stay within agents/skills Markdown, 3 files
  and 60 lines; security agent and skills, hooks, evals, the curator, scripts, CI and license are
  protected. Protective guard rules are never loosened.
- The branch is evaluated against the base branch; only a better (or equal and cheaper) verdict
  is kept, and with `--pr` it is pushed and opened as a draft PR with evidence, cause/change/risk
  and the eval summary. It never merges. `--plan` previews for free.
- 22 tests, including the real report → curator handoff; run by `scripts/check.mjs`.

### Core
- `/engineering-squad:report` documents `--json`, the format the curator reads.

## 1.2.0 — local metrics and report

### Core (`engineering-squad`)
- **Local metrics** in `.claude/engineering-squad/metrics.jsonl`, so the standard improves with evidence:
  - `guard` records every block and confirmation with a stable rule id (`push`, `secret-file`,
    `db-migration`…) and the tool;
  - `stop-check` records findings as counts by pattern, source (built-in or project) and file
    extension;
  - `format` records lint problems per component;
  - `session-context` records session starts with their stacks;
  - new `usage` hook records which agents, skills and slash commands are used.
  Never records commands, prompts, task descriptions, code, file paths or secrets. The folder
  ignores itself in git, the file rotates at 5 MB, and a metrics failure never changes a hook's
  decision. Off with `"metrics": false` or `ENGINEERING_SQUAD_METRICS=off`.
- **`/engineering-squad:report [days] [anonymous] [--save]`**: blocks, confirmations, findings, lint and
  usage, with the three most repeated patterns explained and a concrete fix proposed for each.
  `anonymous` hides component names and project rules and drops session ids.
- `/engineering-squad:doctor` shows the metrics status and no longer counts its own sample guard check.
- 19 new tests (169 total).

## 1.1.0 — unattended mode

### Core (`engineering-squad`)
- **Unattended mode** for runs with nobody watching (scheduler, CI, OpenJarvis), enabled only
  from the runner's environment with `ENGINEERING_SQUAD_UNATTENDED=1` (never from the repository):
  - `guard`: every "ask" becomes a deny; exactly one plain `git push [-u] origin <prefix><name>`
    is allowed (`ENGINEERING_SQUAD_AGENT_BRANCH_PREFIX`, default `agent/`); `gh pr create` must be
    `--draft`. Force, delete, tags, mirror, several refspecs, other remotes and chained or
    wrapped pushes stay denied, as do merging, approving and marking PRs ready. So that the
    allowed push can only reach the original `origin`, remote edits, URL rewrites
    (`insteadOf`, `pushurl`), `git -c`, `GIT_CONFIG*`/`GIT_DIR` and edits inside `.git/` are
    denied too.
  - `session-context`: tells the agents they are unattended, which push is allowed and how to
    finish.
  - `/engineering-squad:ticket` runs end to end without confirmations — agent branch, commit, push and a
    draft PR with the criterion report, failing checks first and **Decisions taken**.
    `/engineering-squad:feature`, `/engineering-squad:commit`, `/engineering-squad:pr` and the orchestrator skip their
    confirmations in this mode.
- 53 new hook tests (150 total).

## 1.0.0 — first release (MIT)

### Core (`engineering-squad`)
- Agents: orchestrator, developer (any stack), reviewer, code-reviewer, security, qa,
  docs-writer, legacy-analyst. All answer in the configured response language.
- Standard skills: core, architecture, API contract, data & migrations, testing, security,
  GitHub/CI/deploy.
- Commands: adopt, feature, ticket, verify, review, deep-review, security-audit, review-pr,
  commit, pr, migration, run, qa, deploy-check, analyze-system, find-skill, doctor.
- Hooks: guard (deny/ask guardrails, secret detection), format (config-driven), stop-check
  (multi-language forbidden patterns), session-context.
- `.claude/engineering-squad.json` project configuration shared by hooks, `/engineering-squad:verify` and CI.
- GitHub PR review workflow template (`claude-review.yml`) and CI generator.
- MCP: GitHub (env token), Atlassian (OAuth), Playwright (pinned).

### Stack packs
- `engineering-squad-python-fastapi`, `engineering-squad-dotnet`, `engineering-squad-node-typescript`, `engineering-squad-java-spring`,
  `engineering-squad-react`.

### Optional
- `engineering-squad-codex`: Codex CLI delegation and second-opinion review.
