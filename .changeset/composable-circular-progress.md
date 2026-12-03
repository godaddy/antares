---
'@godaddy/antares': minor
---

Make CircularProgress composable with a required `Box slot="track"` and optional `Box` or `Text slot="value"`, `Label`, and `Text slot="description"`. Progress state, formatting, and accessible associations remain coordinated by the root.

Export `CircularProgressRenderProps` as an alias of React Aria's `ProgressBarRenderProps` for typing custom render functions.

Breaking: replace label and helperText props with Label children and Text slot="description". Explicitly compose Box slot="track" for the circular indicator and Box or Text slot="value" for visible progress; the root no longer renders these parts automatically.

Rename the root emphasis prop to status for consistency with ProgressBar. Supported values are default, success, warning, and critical. The existing fill colors are preserved, and status defaults to default.

Keep rings at their intrinsic minimum width in narrow flex rows, and wrap long value text within the rendered track width, including custom track widths.
