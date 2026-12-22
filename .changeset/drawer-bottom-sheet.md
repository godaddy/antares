---
'@godaddy/antares': minor
---

Align `Drawer` with the Bottom Sheet design: top and bottom drawers round their page-facing corners to 16px, and on touch (coarse pointer) devices bottom drawers show a decorative handle unless `preventDismissal` is set. A bottom drawer now stops 5rem below the top of the viewport and the top safe area, so long content scrolls inside it. Every drawer pads the safe-area insets of the screen edges it touches, and a top drawer's 5rem gap sits above the bottom safe area. `DatePicker`'s mobile drawer uses the bottom limit instead of `85dvh`.

**BREAKING (`Drawer`):** `minSize` accepts only lengths and percentages, and stops at the same safe-area bound as `maxSize`. Sizing keywords like `max-content` no longer apply, so pass a length or percentage instead.
