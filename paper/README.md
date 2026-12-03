# COSC 573 research paper and reproducible figures

This folder holds the revised nine-page, single-column LaTeX research paper and the saved numerical data used in its experimental figures and tables. The paper uses numbered equations, colored vector TikZ/PGFPlots figures, and booktabs/PGFPlotstable tables. Page numbers are shown as `1, 2, ...`.

## Files

- `COSC573_NaiveBayes_Paper.tex` — editable manuscript source; authors listed alphabetically by surname.
- `COSC573_NaiveBayes_Paper.pdf` — compiled nine-page paper.
- `classifications.csv`, `word_probabilities.csv` — revised recorded model outputs.
- `regenerate_assets.py` — rebuilds the *five* derived CSV tables/plots below.
- `labeled_results.csv`, `diagnostic_results.csv`, `word_ratios.csv` — automatically derived table inputs.
- `figure_word_posteriors.csv`, `figure_repeat.csv` — automatically derived colored chart inputs.

## Reproduce

1. From the GitHub repository root, run `cd paper`, then `python regenerate_assets.py` (or `py -3 regenerate_assets.py` on Windows).
2. Upload the `.tex` and all seven `.csv` files together to Overleaf, with the main document set to `COSC573_NaiveBayes_Paper.tex`. Compile using **pdfLaTeX** twice.
3. The LaTeX source draws the colored plots from the CSVs with PGFPlots, formats the result tables from CSVs with PGFPlotstable, and draws the flow diagram as vector TikZ. No screenshot or external proprietary plotting program is required.
4. To rerun the underlying classifier and refresh the raw CSV results, run `python run_experiments.py` from the repository's `SpamHam/` folder, then copy `SpamHam/experiment_results/classifications.csv` and `SpamHam/experiment_results/word_probabilities.csv` into this `paper/` folder, run the regeneration script and recompile the manuscript. The supplied instructor tests can be rerun with `python -m testrunner` from `SpamHam/`.

**Interpretation:** Only two provided emails have ground-truth labels; the remaining eleven cases are diagnostics rather than an independent accuracy benchmark. Regeneration of visual assets from saved CSVs does not demonstrate independent retraining or new model validation.

## December 2026 verification revision

The updated classifier normalizes incoming tokens, ignores words absent from both dictionaries, reports spam-favoring log-odds and recognized-token coverage, and includes an explicitly optional add-one sensitivity comparison. The default classifier retains the assignment epsilon floor (1e-5). The corrected experiments show `Free` and `free!` behave like `free`. The revised charts and paper CSVs were regenerated using the updated classifier.

## December 2, 2026 final review

The paper now includes Section 7.5 on model/data limitations, removes an obsolete test-timing sentence and an outdated caching suggestion, and corrects the figure caption and course-text epsilon attribution. The PDF grew to nine pages due to the additional limitations subsection.

## Final December 2, 2026 layout update

Table 3 begins on the page immediately after Section 6.2; Section 6.3 follows Table 3. Section 7.5 now separates linguistic/vocabulary limitations from feature-coverage/adaptation limitations. The compiled paper remains nine pages.

## December 2026 reproducibility corrections

- The main experiment contains 2 labeled examples and 11 controlled diagnostics (13 cases). The additional five language/obfuscation limitation probes are generated separately into `SpamHam/experiment_results/limitation_probes.csv`, copied into this folder as `limitation_probes.csv`. They are unlabeled and **not** an accuracy sample.
- `python run_experiments.py` from `SpamHam/` regenerates all recorded experiment CSVs; `python regenerate_assets.py` from `paper/` regenerates Tables 2–4 and charts, displaying compact numerical values while retaining full precision in the recorded sources.
- Table 4 now shows both q_S(w) and q_H(w) so reported ratios can be audited.
- Section 6.3 keeps its explanation next to Table 4, following Table 3 and Figure 3. The paper is nine pages.
- The running header intentionally remains **Preprint**.
