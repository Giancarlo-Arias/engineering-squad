# Getting started

## 1. Install (5 minutes)

1. Make sure you have Claude Code, **Node.js ≥ 18** (`node --version`) and git, and that git can
   read the private engineering-squad repository **without prompting** (Claude Code never asks for
   credentials):
   - SSH: a key loaded in `ssh-agent`, with github.com in `known_hosts`; or
   - HTTPS: `gh auth login` then `gh auth setup-git`, and set the environment variable
     `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` if you have no GitHub SSH key.
   Optional: in `/plugin` → Marketplaces → engineering-squad → **Enable auto-update** to receive updates.
2. In Claude Code:
   ```text
   /plugin marketplace add Giancarlo-Arias/engineering-squad
   /plugin install engineering-squad@engineering-squad
   ```
   Pick the **response language** when asked (you can change it later in `/config`).
3. Install the packs for your stacks (any combination):
   ```text
   /plugin install engineering-squad-python-fastapi@engineering-squad
   /plugin install engineering-squad-dotnet@engineering-squad
   /plugin install engineering-squad-node-typescript@engineering-squad
   /plugin install engineering-squad-java-spring@engineering-squad
   /plugin install engineering-squad-react@engineering-squad
   /plugin install engineering-squad-nextjs@engineering-squad
   /plugin install engineering-squad-react-native@engineering-squad
   ```
   No pack for your language (Go, Rust, PHP, Ruby, Kotlin…)? The core works anyway with the
   `developer` agent and the language-agnostic standard.
4. From your project directory, start `claude --agent engineering-squad:orchestrator`. The first message should show the session context.

Start the orchestrator with `claude --agent engineering-squad:orchestrator` from the project directory. During adoption, approve the namespaced `"agent": "engineering-squad:orchestrator"` in `.claude/settings.json` (shared) or `.claude/settings.local.json` (personal) to start future sessions with plain `claude`. Existing projects should merge this key without replacing other settings. The plugin no longer selects a default agent.

For new JavaScript/TypeScript projects, the default is pnpm. Pin the exact compatible version in `packageManager`, commit `pnpm-lock.yaml`, and use the same commands in local checks and CI. Existing projects keep their package manager unless migration is explicitly approved.

## 2. Adopt the standard in a project

```text
/engineering-squad:adopt          # existing repository
/engineering-squad:adopt new      # empty folder / new project
```

It walks you through checkpoints — nothing is written without your OK:

1. Detects components (`backend/`, `frontend/`…) and their stacks.
2. Writes `.claude/engineering-squad.json` (setup, checks, format, lint, start, audit per component) and
   runs each check once to confirm the commands exist.
3. Writes the `## Project profile` in `CLAUDE.md`.
4. Generates `.github/workflows/ci.yml` (one `ci-<component>` job each),
   `claude-review.yml`, PR template, dependabot and CODEOWNERS.
5. Offers project permission rules in `.claude/settings.json`.
6. Recommends third-party skills for your stacks and vets them before installing.
7. Reports gaps against the standard into `## Known technical debt`.
8. Gives you the manual checklist (branch protection, Claude GitHub App + secret, deploy
   platform, MCP credentials).

Run `/engineering-squad:doctor` afterwards.

## 3. Daily work

| You want to… | Do |
|---|---|
| Build a feature | describe it, or `/engineering-squad:feature Orders "list and create orders"` |
| Work a ticket | `/engineering-squad:ticket PROJ-123` or `/engineering-squad:ticket #42` |
| Check everything like CI | `/engineering-squad:verify` |
| Review before a PR | `/engineering-squad:review` (standard) · `/engineering-squad:deep-review` (technical) |
| Commit and open a PR | `/engineering-squad:commit` → push yourself → `/engineering-squad:pr` |
| Review a teammate's PR | `/engineering-squad:review-pr 57` (add `--comment` to post a summary) |
| Test in a browser | `/engineering-squad:qa "create an order as SALES"` |
| Before deploying | `/engineering-squad:deploy-check` + `/engineering-squad:security-audit` |

## 4. MCP credentials (optional)

Set environment variables in your OS (never in the repo):

- `GITHUB_PAT` — GitHub fine-grained token (this repo; read + "Pull requests: write" if Claude
  should comment) for the `github` MCP. Without it, engineering-squad uses the `gh` CLI.
- `POSTGRES_MCP_DSN` — connection to a **local** database with a read-only user, for the
  read-only `postgres` MCP of the Python and Node packs.
- Atlassian: run `/mcp` and log in.

How to set an environment variable (then **restart Claude Code**):

| OS | Command |
|---|---|
| Windows (PowerShell) | `setx GITHUB_PAT "<token>"` |
| macOS / Linux | add `export GITHUB_PAT="<token>"` to `~/.zshrc` or `~/.bashrc` |

Both MCP servers are optional. If you don't set them up, `/mcp` and `/engineering-squad:doctor` will list
`github` as failed ("Authorization header is badly formatted") and `atlassian` as "needs OAuth".
That is expected: everything else works, and GitHub tasks use the `gh` CLI instead.

## 5. Troubleshooting

- **`github` MCP shows as failed ("Authorization header is badly formatted").** `GITHUB_PAT` is not
  set. Set it (section 4) and restart Claude Code, or ignore it and use the `gh` CLI.
- **"Session-context hook not seen" in `/engineering-squad:doctor`.** The plugin was installed after the
  session started. Restart Claude Code.

- **A hook blocked something legitimate.** Read the reason. Secret file false positive → adjust
  `protectedPaths`; pattern false positive → adjust `forbidden` / `builtinPatterns` in
  `.claude/engineering-squad.json`. Report real false positives to the vendor with the command and reason.
- **Format hook does nothing.** The component has no `format` entry and no built-in default
  applies (only ruff, Prettier and gofmt are defaults). Add a fast single-file formatter to
  `engineering-squad.json`.
- **"node: command not found" in hooks.** Install Node.js ≥ 18 and restart Claude Code.
- Anything else: `/engineering-squad:doctor`.
