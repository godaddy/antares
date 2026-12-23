---
'@godaddy/antares': minor
---

Add agent-aware component infrastructure. Components register with a page-level agent manager and expose structured metadata (kind, label, actions, state, controls) that AI agents can read via `snapshot()` from the new `@godaddy/antares/agent` entry point.

Button, TextField, Select, and NumberField are the first components wired with agent metadata. Actions call through RAC state contexts directly; labels resolve from the DOM via ARIA attributes.
