# Onboarding: complete this skill with your Codex agent

> Version: 2026-12-03. For teammates whose agent ships a built-in Suno plugin.

## 0. What you get

The repository is public: <https://github.com/xliang834/suno-compose-skill>.
It is a knowledge base for operating Suno; installed in DSH it becomes the `suno-compose` skill,
and Codex can read it directly as reference material.

Your job: use the Suno plugin built into your agent to do a **read-only inventory**, diff it against
what we already cover, then write the gaps into the repo and open a PR.
**Do not generate songs, do not download, do not spend credits.**

## 1. Five steps

```bash
# ① clone
git clone https://github.com/xliang834/suno-compose-skill
cd suno-compose-skill
node scripts/check.mjs        # expect: check ok
```

② **Point the agent at the contract.** First message in your Codex session:

> Read AGENTS.md at the repository root and follow its workflow.

If your Codex version does not auto-load `AGENTS.md`, this sentence is the fallback — confirm it read it.

③ **Read-only inventory** (copy the whole block):

> You are a collaborating agent on the suno-compose-skill repository. Start with a read-only
> inventory: list what your built-in Suno plugin can do (tool names, parameters, credit impact,
> limits, refusal cases). Do not execute any generation or write operation.
> Then read SKILL.md and references/, and diff against docs/capability-matrix.md. Output a table:
> capability / our status / plugin type (api|browser|unknown) / can it do it / gap.
> Output the table only, do not edit files.

④ **Claim a task** from `docs/tasks.en.md` (e.g. T4 Lyrics AI) and name your issue/PR `T4: ...`.

⑤ **Edit and submit**:

```bash
git switch -c feat/lyrics-ai
# edit one content source + the matrix row
npm run check
git add -A && git commit -m "docs: T4 lyrics AI coverage"
git push -u origin feat/lyrics-ai
gh pr create --fill
```

## 2. Boundaries you must respect

| Rule | What it means |
| --- | --- |
| Credits | Ask before any generation/edit/paid call; produce read-only plans by default |
| Downloads | Never download, mirror or propose downloading Suno output |
| Secrets | No cookies or tokens; scripts document env var names only |
| Evidence | Date + UI version + observed behaviour for every claim |
| Conflicts | Do not overwrite a disagreement; record it in the matrix's Diff notes |
| Portability | No personal home paths (`C:/Users/...`); use `~` or `%USERPROFILE%` |

## 3. Using a built-in plugin correctly

- **Ask for capabilities before acting.** Many Suno plugins are API-based and differ from the web
  UI. Collect "actions / parameters / credits / limits" first — that step is free.
- **The API-vs-UI difference is knowledge.** Record it in the matrix's plugin-type and notes columns.
- **Do not let it write code** here: this is a knowledge repo. Executable extras go in `optional/`
  after reading `docs/execution-layer.en.md`.
- **Mark unverifiable rows `unknown`** — a documented unknown beats an invented fact.
- **Grade plugin self-report first.** Anything from plugin docs/self-report starts at
  `documented-by-plugin` and only goes into the matrix and `references/via-plugin.md`; one
  authorized run upgrades it to `observed`; re-verification makes it `verified` and eligible for
  `SKILL.md`.

## 4. Pre-submit checklist

- [ ] `npm run check` green
- [ ] One content source + matching matrix row (+ CHANGELOG Unreleased)
- [ ] Every new claim has evidence (date/version/observation)
- [ ] New claims carry an evidence grade (`documented-by-plugin` / `observed` / `verified`); only
      `verified` ones entered the main text
- [ ] No personal paths, accounts or tokens
- [ ] No credits spent, no downloads
- [ ] PR title starts with the task id (`T4: ...`)

## 5. Stuck?

Read the hard rules and workflow in `AGENTS.md`, then the status definitions in
`docs/capability-matrix.md`. Still unsure: open an issue with the evidence you already have.
