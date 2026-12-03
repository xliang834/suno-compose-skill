# Execution layer (`optional/`) rules

> Version: 2026-12-03. The execution layer is **optional**: this repository ships knowledge by default.

## When it is worth adding

- A capability is too unstable through the web UI (e.g. page-normalised batch operations) and can be
  done reliably through a public API.
- A flow can be frozen into an "input → validate → output" script without human judgement.

## Hard requirements

1. **No secrets.** Read credentials from environment variables (e.g. `SUNO_API_KEY`); the README
   documents the variable name and how to obtain it, never a value.
2. **Dry-run by default.** Without `--apply`, print the plan only; real execution needs an explicit flag.
3. **Credit warning.** Every credit-spending action states "N credits per run, needs user approval"
   in `--help` and at the top of the README.
4. **No downloads.** Do not save Suno output locally (repository rule); return metadata or
   in-platform links only.
5. **Testable.** At least one offline unit test (parsing, parameter validation, plan generation).
6. **No heavy dependencies.** Prefer Node built-ins; explain any new dependency in the PR.
7. **Version pinned.** Document the API version / endpoints / limits in the README; bump minor on
   interface changes.

## Layout

```
optional/
  api-surface.md        # capability record (endpoints/params/limits/errors), from T8
  <tool-name>/
    README.md          # purpose, env vars, credit cost, dry-run usage, testing
    main.mjs           # dry-run by default
    main.test.mjs      # offline unit tests
```

## Review gates

- The PR must include: a capability table, dry-run output, one real (or mocked) run log, test results.
- `npm run check` must pass; new files must be listed in `package.json` `files` if they ship.
- A maintainer confirms the capability genuinely needs an execution layer rather than clearer UI steps.
