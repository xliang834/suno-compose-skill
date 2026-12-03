# optional/ — executable extras (empty by design)

This directory is reserved for optional executable helpers. The repository works without it.

Read `../docs/execution-layer.zh.md` (or `.en.md`) before adding anything here. In short:

- Credentials come from environment variables only; never commit a token.
- Scripts dry-run by default and must warn about credit cost.
- Suno output is never downloaded or stored locally.
- One offline unit test per script.

A first contribution could be `api-surface.md` (task T8): a table of the built-in Suno plugin's
callable surface, with no credentials.
