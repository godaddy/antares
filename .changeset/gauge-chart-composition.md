---
'@godaddy/antares': minor
---

`GaugeChart` now composes its center and range from `GaugeChartCenter` and `GaugeChartRange`.

- Place `GaugeChartCenter` before `GaugeChartRange` when using both.
- Replace `label` and `subLabel` with the center's `value` and `description` slots. Replace `rangeLabel` with the range's `min` and `max` slots.
- Use `valueLabel` for accessible value text. ARIA naming and description props now apply to the inner meter.
- The root drops `as`, `areas`, `rows`, `role`, and the meter value attributes.
