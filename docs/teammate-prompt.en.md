# Prompts for a teammate agent (EN)

> Send prompt 1 first; after the diff table is reviewed, send prompt 2. Copy as-is.

## Prompt 1 — read-only inventory (spends nothing)

```text
You are a collaborating agent on the suno-compose-skill repository:
https://github.com/xliang834/suno-compose-skill
(You are a collaborator; clone it, or unzip the archive if you have no local copy.)

Read-only phase — three steps:

1. Read AGENTS.md at the repository root in full (open the file directly if your session does not
   load it automatically). It is the contract you must follow.
2. Read SKILL.md and every file under references/ (prompting, modes, upload-and-login,
   tool-adapters, via-plugin), then docs/capability-matrix.md and docs/tasks.en.md.
3. Inventory your built-in Suno plugin/integration read-only: the actions it exposes, parameters,
   credit impact, limits and refusal cases, and its type (api / browser / other).

Hard rules (breach = revert):
- Execute no generation, edit, download, Replace Section or paid call. Read only.
- Never output or commit cookies, tokens, keys or account identifiers.
- Do not copy plugin implementation into the repo.
- Every claim needs evidence: date + version + what you actually observed; write "unknown" when you
  have not verified it.
- Never overwrite a disagreeing claim; record it in the matrix's Diff notes.

Output only — edit no files:
- A diff table: capability / our status (covered|partial|missing|unknown) / your plugin type /
  can it do it / gap / suggested task (T1–T9).
- An evidence-grade column: documented-by-plugin, observed or verified for each row.
- In ≤ 5 lines: which T-task you recommend claiming first, and why.
```

## Prompt 2 — claim a task and land it as a PR

```text
The inventory is approved. Follow the workflow in AGENTS.md and work only on T<n> (replace <n>).

- One task per branch: feat/<domain>-<slug>.
- Change one content source (SKILL.md or one references/*.md) plus its matrix row and the
  CHANGELOG "Unreleased" entry.
- Plugin-channel facts go to references/via-plugin.md; never state them as conclusions in SKILL.md
  unless the evidence grade is verified.
- Update docs/capability-matrix.md: status, channel (browser|plugin|api), evidence grade, evidence,
  owner.
- Run npm run check until it is green. Do not bypass it.
- Open a PR using .github/PULL_REQUEST_TEMPLATE.md, title starting with the task id
  ("T<n>: ..."), body containing your diff table and the check output.

Stop and ask me before anything that spends credits: state how much it costs, what you expect to
get, and what happens if it fails.
```
