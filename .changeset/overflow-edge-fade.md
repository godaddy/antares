---
'@godaddy/antares': minor
---

Fade the edges of overflowing Tabs, SegmentedController, ToggleButtonGroup and horizontal ProgressSteps scroll areas while more content remains in that direction. All four now share one internal scroll area, so SegmentedController's scroll controls page by 80% of the visible width and use the same 16px chevrons as Tabs. ToggleButtonGroup now scrolls with controls inside its border instead of clipping buttons that don't fit. Horizontal ProgressSteps keep their full titles instead of truncating and scroll once they no longer fit.
