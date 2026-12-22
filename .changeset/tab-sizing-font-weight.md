---
'@godaddy/antares': patch
---

Align tab sizing with button standards: increase block padding from ~5.5px to 8px and inline padding from 8px to 12px, and update line-height from 1.125 to the `--font-action-line-height` token (1.375) so both underline and manilla designs meet a 40px minimum height. Replace the hardcoded `bolder` font-weight with `var(--font-action-weight)` in Tabs, ToggleButton, and ProgressSteps so all three resolve through the same design token as Button and Menu (500 for GoDaddy, bold for other brands).
