---
'@godaddy/antares': minor
---

Compose `MetricsLockup` with `Text` children in the `title`, `value`, and `description` slots. Migrate the former `title`, `data`, and `description` props to the corresponding slots.

Use `MetricsLockupInfo` in a `Header` for tooltip content, and place `MetricsLockupTrend` with its `direction` prop beside the description. Wrap the value and description in a `Group` when using `compact`.
