# Work items T1–T8 (English)

> Version: 2026-12-03. Tasks come from the `missing` / `unknown` rows in
> `docs/capability-matrix.md`.
> Claim by opening an issue or naming your PR `T<n>: <title>`; one task per branch
> `feat/<domain>-<slug>`.

Shared constraints:

- Spend nothing without approval: read-only discovery first; generation must be approved by the user.
- No secrets, no account identifiers, no downloads of Suno output.
- Every claim carries evidence (date + UI version + what you observed).
- Update the matrix row, add a `CHANGELOG.md` entry under "Unreleased", and pass `npm run check`.

---

## T1 Tool-adapters completion

- **Goal:** make the skill usable from Playwright / CDP / other browser MCPs.
- **Evidence:** one end-to-end run of "set source → Extend → verify" on a non-ego-browser tool.
- **Output:** measured column(s) and pitfalls in `references/tool-adapters.md`.
- **Done when:** every mapped operation has a working equivalent, and dead ends are labelled.
- **Not:** new frameworks or runtime dependencies.

## T2 Persona / Voice

- **Goal:** document creation, reuse, binding and limits of Personas (account-scoped? usable in
  Cover/Extend?).
- **Evidence:** read-only page structure and entrance checks. Never record any voice sample or
  identity data.
- **Output:** `references/personas.md` (new) + a `SKILL.md` section + matrix row.
- **Done when:** the doc answers "can a Persona be reused across songs" and "is it free-tier
  usable".
- **Not:** storing anyone's voice, account or identity.

## T3 Stems

- **Goal:** entry point, output shape, paywall and guidance for stems.
- **Evidence:** paywall copy (read-only) and entrance location.
- **Output:** a section in `references/modes.md` + matrix row.
- **Done when:** it states what free tier sees vs what Pro gets.
- **Not:** generating or downloading stems.

## T4 Lyrics AI

- **Goal:** Suno's built-in lyric writing/editing: entry, style/language inputs, whether the result
  lands in the lyric box.
- **Evidence:** UI elements and a zero-song-credit trial (ask first if a generation is required).
- **Output:** an addition to `references/prompting.md` + matrix row.
- **Done when:** it explains when to use it vs writing lyrics yourself.
- **Not:** treating generated lyrics as copyright-safe material.

## T5 Speech / Visuals modes

- **Goal:** what these modes actually do and their limits (TTS? visuals?).
- **Evidence:** page structure + a read-only check; keep `unknown` if unverified.
- **Output:** expand the modes section of `SKILL.md` + matrix row.
- **Done when:** at least "do they share credits with Songs" is answered.
- **Not:** guessing — write `unknown` instead.

## T6 Playlist and sharing

- **Goal:** playlist CRUD, public links, sharing surface.
- **Evidence:** read-only page ops + one dummy share link (never a real work).
- **Output:** `references/library.md` (new) + matrix row.
- **Done when:** it states whether sharing is revocable and whether links are public.
- **Not:** sharing any real work publicly.

## T7 Credits and pricing refresh

- **Goal:** update the 2026-11 free/Pro/Premier snapshot, stamped with a date.
- **Evidence:** pricing page text (read-only), with the capture date.
- **Output:** `SKILL.md` §0 and the paywall section of `references/modes.md`.
- **Done when:** numbers are dated and "check the official page" is stated.
- **Not:** paying for anyone or recommending payment methods.

## T8 Built-in plugin API surface (execution layer)

- **Goal:** record your Suno plugin's callable surface (tools/endpoints, parameters, limits, error
  semantics) as a reference table.
- **Evidence:** the plugin's own schema or help output; execute no credit-spending calls.
- **Output:** `optional/api-surface.md` (new) + the "API" matrix row.
- **Done when:** a reader can decide "API or UI" for each capability.
- **Not:** tokens, credential-bearing base URLs, account ids.

## T9 Plugin-channel smoke run (via-plugin)

- **Goal:** run one minimal path through your built-in plugin (e.g. "list the last 3 tracks" plus one
  **authorized** text-to-song), prove the plugin channel works, and record tools/parameters/credits/
  differences in `references/via-plugin.md`.
- **Evidence:** the call record (sanitized), a date, and a UI comparison.
- **Output:** a measured section in `references/via-plugin.md` + the matrix row's channel/evidence.
- **Done when:** a reader can tell "plugin vs browser" for that capability, credits included.
- **Not:** copying the plugin implementation into `optional/`, committing secrets, or any
  unauthorized generation.
