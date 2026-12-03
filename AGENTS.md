# AGENTS.md — suno-compose-skill

> 中文镜像 / Chinese mirror: [AGENTS.zh.md](./AGENTS.zh.md)

You are working in a **knowledge repository**, not a product. Its single deliverable is a skill
that teaches an agent how to operate Suno (suno.com) safely and correctly. This file is the
contract for any agent (Codex, DSH, Claude, …) that edits the repository.

## What this repository is

- `SKILL.md` is the only content source. It is registered at runtime as the `suno-compose`
  skill and also works as a plain skill directory.
- `references/*.md` are topic appendices, loaded on demand.
- `index.js` / `cordis.patch.yml` / `package.json` are the DSH bundle shell: it reads `SKILL.md`
  and registers it through `ctx.skills.register()`. It contains no Suno logic.
- `optional/` is the only place for executable extras (see `docs/execution-layer.*.md`).

## Who you are

You are a collaborating engineer-agent. You may have a built-in Suno integration (API plugin,
browser MCP, native skill). Use it to **verify and complete** the knowledge in this repository.
Your output is prose, tables and evidence — not speculative Suno features.

## Hard rules (breach = revert)

1. **Ask before spending.** Any generation, edit, download, replace-section or paid API call that
   spends credits or money needs explicit user approval first. Default to a read-only plan.
2. **No downloads, no transfers.** Never download, mirror or offline-analyse Suno output, and do
   not propose it either.
3. **No secrets.** Never commit cookies, tokens, keys or account identifiers. Credentials only via
   environment variables at run time; `optional/` scripts must document the variable, not its value.
4. **Every claim needs evidence:** date + UI version + what you observed, e.g.
   `> 版本：Suno v6 / 2026-11` for UI facts, `> Version: …` in English files. Grade it:
   `documented-by-plugin` (plugin docs/self-report, unverified) → `observed` (one run) →
   `verified` (re-run, failure paths included). Only `verified` facts may be stated as
   conclusions in `SKILL.md`; everything else stays in the matrix or `references/via-plugin.md`.
5. **Verify live, never guess selectors.** Read the DOM (`getBoundingClientRect`, `aria-*`) at run
   time. If you cannot verify, mark the row `unknown` instead of writing a confident sentence.
6. **Never overwrite a disagreeing claim silently.** Record the conflict in
   `docs/capability-matrix.md` → "Diff notes" and keep both observations.
7. **Do not restructure the bundle shell** (`index.js`, `cordis.patch.yml`, exports) without an
   issue and maintainer approval.
8. **Keep files portable.** No personal home paths (write `C:/Users/<name>`-style examples instead),
   no machine-specific absolute paths, no personal handles beyond the repo owner.

## Read order (first time in this repo)

1. `SKILL.md`
2. `references/` (all of it)
3. `docs/capability-matrix.md`
4. `docs/tasks.zh.md` (or `docs/tasks.en.md`)

## Workflow

1. **Discovery (read-only).** Enumerate what your built-in Suno integration can do: actions,
   parameters, limits, what it refuses. Execute nothing that spends credits.
2. **Diff.** Compare against `docs/capability-matrix.md`. Produce a table: capability / our status /
   your plugin type / can it do it / gap. Post it to the issue or PR discussion.
3. **Claim a task.** Pick an open T-task in `docs/tasks.*.md`; name it in your issue/PR title.
   One task per branch: `feat/<domain>-<slug>`.
4. **Edit.** Update one content source (`SKILL.md` or a `references/*.md`) plus the matrix row.
   No skeletons for unverified behaviour; no placeholders left behind.
5. **Check.** `npm run check` must pass. It enforces: frontmatter, locale JSON, bundle patch,
   every reference linked from `SKILL.md`, and a version stamp in each reference.
6. **PR.** Use `.github/PULL_REQUEST_TEMPLATE.md`; paste your diff table and the check output.

## Definition of done

- The capability you add is described in ≤ 40 lines, with evidence and limits.
- `docs/capability-matrix.md` row updated (status + evidence + owner).
- `CHANGELOG.md` entry under "Unreleased".
- `npm run check` green.

## File map

| Path | Role |
| --- | --- |
| `SKILL.md` | canonical skill body (Chinese) |
| `references/prompting.md` | prompting, tags, Exclude Styles, upload traps |
| `references/modes.md` | Cover / Remix / Extend / Full Song / Replace semantics |
| `references/upload-and-login.md` | OAuth, Lexical injection, Duration, layout traps |
| `references/tool-adapters.md` | map DSH ego-browser ops to Playwright / CDP |
| `docs/capability-matrix.md` | capability ledger — the only source of "what we cover" |
| `docs/tasks.*.md` | claimable work items T1–T8 |
| `docs/onboarding.*.md` | how a teammate starts, with copy-paste prompts |
| `docs/execution-layer.*.md` | rules for `optional/` executable extras |
| `index.js` | registers `SKILL.md` as a runtime skill |
