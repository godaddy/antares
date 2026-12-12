---
'@godaddy/antares': minor
---

Compose `MetricsLockup` from slotted children instead of props.

Breaking changes: replace `title`, `data`, and `description` with `Text` children in the `title`, `value`, and `description` slots. A `Heading` can also fill the `title` slot. Replace `titleInfo` with a `TooltipTrigger` whose `Button` uses the `info` slot; pressing the button still pins the tooltip. Replace `trend` with an `Icon` in the `positive`, `negative`, or `neutral` slot. Replace `compact` with a `Flex` row around the value and description. The root no longer accepts the HTML `title` attribute.
