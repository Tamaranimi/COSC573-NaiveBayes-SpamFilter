# SpamHam — Implementation and tests

This directory contains the COSC 573 multinomial Naive Bayes spam filter, original assignment inputs, test infrastructure, and recorded diagnostic experiments. The classifier preserves the instructor-facing `SpamHam.evaluate(words)` interface.

## From this directory, run

```powershell
python src/main.py
python -m testrunner
python -m unittest discover -s verification_tests -v
python run_experiments.py
python src/live_demo.py
```

The live demo prompts `Email >` for custom inputs; a blank line exits.

## Model details

- Input tokens are split on whitespace by the calling scripts. The classifier lowercases each token and strips characters other than letters `a–z` and digits `0–9`.
- Empty tokens and words absent from *both* training dictionaries are ignored. A recognized word may occur in only one class dictionary.
- `evaluate(words)` uses equal class priors (`0.5` each) and the assignment's `1e-5` probability floor for recognized tokens; computations use log probabilities and a stable sigmoid.
- `evaluate_details(words, smoothing='floor')` additionally reports spam posterior, spam-versus-ham log-odds, token counts, and recognized coverage.
- `evaluate_details(words, smoothing='laplace')` is an **optional**, guarded add-one comparison over the combined observed vocabulary. It excludes absent-from-both words and is not the default prediction method.

## Recorded checks

- Supplied spam example: `P(spam) = 1.0` after floating-point rounding; log-odds about `+59.318`; recognized `75/140` tokens.
- Supplied ham example: `P(spam) ≈ 3.64e-46`; log-odds about `−104.626`; recognized `125/232` tokens.
- Instructor tests: **2 passed**. Additional normalization/smoothing regression tests: **4 passed**.
- `free`, `Free`, and `free!` produce the same posterior (about `0.846196`) after normalization.
- `run_experiments.py` evaluates **13 cases**: two instructor-labeled examples and eleven controlled diagnostics. The other cases are **not** independently labeled messages.

The saved experiment outputs are in `experiment_results/`: `classifications.csv`, `word_probabilities.csv`, and `RESULTS.md`. Five further limitations examples are preserved separately in `../paper/limitation_probes.csv`; the current `run_experiments.py` does **not** create that five-case file.

These are functional and diagnostic results, **not** real-world classification accuracy estimates. See [`PROJECT_NOTES.md`](PROJECT_NOTES.md) and the [repository's main README](../README.md).
