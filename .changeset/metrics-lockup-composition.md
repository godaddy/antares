---
'@godaddy/antares': minor
---

Compose `MetricsLockup` from children instead of props.

Breaking changes: replace `title` with a `Heading` or `Text` in the `title` slot. Replace `data` and `description` with `Text` children in the `value` and `description` slots. Replace `titleInfo` with a `TooltipTrigger` and its `Button`, both in the `info` slot; pressing the button still pins the tooltip. Replace `trend` with an `Icon` in the `positive`, `negative`, or `neutral` slot. Replace `compact` with a `Flex` row around the value and description. The root no longer accepts the HTML `title` attribute.

The positive trend color now comes from the success color token, and the value uses tabular numbers so its width stays steady when it updates. `TooltipTrigger` accepts a `slot` prop, so a parent like `MetricsLockup` can control its open state.
