# Evidence checklist

Use one row per check. Keep this template blank until measured, and attach only public or synthetic evidence.

| Commit | Check | Status | Expected | Observed | Command/browser + viewport | File or log | Limitation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| — | Local source assertions | NOT RUN | setup and CTA tests pass | — | node qa.mjs | — | Static only |
| — | Responsive + RTL | NOT RUN | no overflow at 320/390/1280 CSS px; no clipped CTA | — | browser + screenshots; real Arabic copy | — | Simulated RTL alone cannot prove localization |
| — | Keyboard + focus | NOT RUN | Tab and Shift+Tab reachable; focus visible; CTA opens target | — | keyboard in real browser | — | Separate screen-reader check if claimed |
| — | Isolated mock form, if used | NOT RUN | invalid sends zero; valid sends once; failure preserves input | — | synthetic fixture only | — | Do not submit a lead on the live site |
| — | Performance | NOT RUN | meet agreed budgets | — | three cold mobile lab runs, median LCP/CLS | — | This is not field INP |
| — | CTA destination and data | NOT RUN | page reaches correct local target; no unapproved network | — | inspect URL and network | — | Separate approved live-path check |

Use PASS only with evidence, FAIL for a demonstrated mismatch, NOT RUN when unavailable. State scope and which required checks block release.
