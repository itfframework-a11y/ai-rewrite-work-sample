# Same number, wrong decision

A small, fictional AI evaluation you can run with any chat assistant. The question: can a rewrite preserve what a number *means*, not just keep the number?

1. Open [preview.html](preview.html) in your browser. If you’re viewing this on GitHub, download the file first; GitHub shows the HTML as source.
2. Pick a case. Paste the two prompts into a fresh AI chat, one at a time.
3. Score the final reply using the checklist. If you would need to guess whether a criterion was met, don't mark it as met.
4. Repeat in a fresh chat for the next case. Note the model or mode and date. If comparing assistants, use the same prompts and avoid generalizing from a single run.

**No account or setup is needed for the preview.** It includes fictional practice replies so you can try the scoring without opening an AI chat. The page does not call a model, save your answers, or send anything anywhere. A human scores the reply; the page only totals the checks.

| Case | What must survive the rewrite |
| --- | --- |
| Terse cost | A delay has a cost; it is not a recommendation to wait. Untested shifts were not failures. |
| Explicit cost | The correction changes the project schedule cost, not a waiting period. No restart date is set. |
| Required wait | The correction changes when to retest after a failed check, not the project schedule. |

The prompts are adapted from a portfolio example, not exact transcripts. This repository makes no claims about model rankings or production reliability. No AXIS plugin, private instructions, ITF kernel, or proprietary implementation is included.

[Original portfolio work sample](https://itfframework-a11y.github.io/PhillipPacker.github.io/#work-sample)
