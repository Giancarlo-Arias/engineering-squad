---
name: doctor
description: Diagnose the engineering-squad setup on this machine and repo — required tools, hooks working, engineering-squad.json valid and its commands available, profile completeness, installed packs vs stacks, MCP credentials present, CI and review workflows. Read-only.
disable-model-invocation: true
---

Diagnose the engineering-squad setup. **Read-only**: don't install, change or create anything; only report
and propose fixes.

1. **Tools:** `node --version` (≥ 18, hooks need it), `git --version`, `gh --version` +
   `gh auth status` (optional), and the tools each component needs (first word of its `setup` and
   `checks` commands: `uv`, `pnpm` (or the existing package manager), `dotnet`, `./mvnw`/`java`, `go`, `cargo`…).
2. **Hooks:** confirm the session-context information appeared at session start. Then run the
   guard hook on a harmless and a forbidden sample by piping JSON to it:
   `echo '{"tool_name":"Bash","tool_input":{"command":"git push"}}' | ENGINEERING_SQUAD_METRICS=off node "${CLAUDE_PLUGIN_ROOT}/hooks/scripts/guard.mjs"`
   must print a `deny` decision; the same with `git status` must print nothing. Keep
   `ENGINEERING_SQUAD_METRICS=off` (in PowerShell: `$env:ENGINEERING_SQUAD_METRICS='off'` first, then remove it)
   so the sample block isn't counted in the metrics. **Metrics:** on or off (`"metrics"` in the
   config, `ENGINEERING_SQUAD_METRICS`), and the size and date range of `.claude/engineering-squad/metrics.jsonl`
   if it exists.
3. **Config:** `.claude/engineering-squad.json` parses; every component path exists; every
   `forbidden[].pattern` compiles as a JavaScript regex; `format`/`lint` entries are arrays whose
   first element is an available command.
4. **Profile:** `CLAUDE.md` has `## Project profile`; count `TODO`/`<placeholder>` values.
5. **Packs:** each component's `stack` has its pack installed (its agent and `stack-<id>` skill
   are available); otherwise give the `/plugin install <pack>@engineering-squad` command.
6. **MCP:** which engineering-squad MCP servers are connected (`/mcp` shows them); for `github`, whether the
   `GITHUB_PAT` environment variable is set (check existence only — **never print it**). `github` and
   `atlassian` are optional: report a missing `GITHUB_PAT` or pending Atlassian OAuth as ⚠️ (not ❌) and
   say the `gh` CLI is used instead.
7. **GitHub:** `.github/workflows/ci.yml` has one `ci-<name>` job per component with the same
   steps as `checks`; `claude-review.yml` exists and pins the action by SHA.

Report a checklist: item · status (✅ / ⚠️ / ❌) · fix.
