# COSC 573 — Research paper

This folder contains the **nine-page** research paper, its editable LaTeX source, recorded numerical inputs, and a small asset-preparation script.

## Main files

- `COSC573_NaiveBayes_Paper.pdf` — submitted paper.
- `COSC573_NaiveBayes_Paper.tex` — editable manuscript (11-point, single column, numbered equations; retains the intentional **Preprint** running header).
- `classifications.csv` and `word_probabilities.csv` — recorded experimental outputs used for the study.
- `labeled_results.csv`, `diagnostic_results.csv`, `word_ratios.csv`, `figure_word_posteriors.csv`, `figure_repeat.csv` — derived data assets used by the LaTeX document.
- `limitation_probes.csv` — five separate, **unlabeled**, constructed language/obfuscation examples, not part of the main 13-case experiment.
- `regenerate_assets.py` — regenerates the five derived CSV assets from the saved `classifications.csv` and `word_probabilities.csv` files. This **does not** retrain or rerun the classifier.

## Rebuild the document

From the repository root:

```powershell
cd paper
python regenerate_assets.py
pdflatex -interaction=nonstopmode -halt-on-error COSC573_NaiveBayes_Paper.tex
pdflatex -interaction=nonstopmode -halt-on-error COSC573_NaiveBayes_Paper.tex
```

The PDF build requires a working pdfLaTeX installation with the packages specified in the `.tex` preamble. Alternatively, upload the `.tex` file and **all seven CSV files** to Overleaf and compile with pdfLaTeX twice. The figure and table data assets must be alongside the `.tex` file. If MiKTeX creates `.aux`, `.log`, or `.out` files, they are temporary compiler outputs, not research deliverables.

To rerun the underlying thirteen-case experiment first, go to `SpamHam/` and execute `python run_experiments.py`. To then update the paper's saved source results, copy the generated `classifications.csv` and `word_probabilities.csv` from `SpamHam/experiment_results/` into this `paper/` folder before invoking `regenerate_assets.py`.

## Interpretation

The paper's experiment contains **two instructor-provided labeled examples and eleven controlled diagnostics**. Only the first two are ground-truth-labeled. The five separate limitation probes are also constructed and unlabeled. The study therefore does not claim generalization accuracy on an independent test set. The paper retains Section 7.5 on linguistic/vocabulary and feature/adaptation limitations.

For implementation details and execution commands, see the [main README](../README.md) and [`SpamHam/README.md`](../SpamHam/README.md).
