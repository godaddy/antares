---
'@godaddy/antares': minor
---

Align `Drawer` with the Bottom Sheet design: top and bottom drawers round their page-facing corners to 16px, and bottom drawers show a decorative handle unless `preventDismissal` is set. A bottom drawer now stops 5rem below the top of the viewport, plus the top safe area, and pads the bottom safe area, so long content scrolls inside it. `DatePicker`'s mobile drawer uses this limit instead of `85dvh`.
