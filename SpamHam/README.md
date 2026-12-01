# COSC 573 — Naive Bayes Spam Filter

The revised classifier preserves the instructor-tested `evaluate(words)` API and default epsilon=1e-5 floor. It normalizes whitespace tokens by lowercasing and removing punctuation, skips tokens absent from **both** supplied count dictionaries, and exposes details via `evaluate_details(words, smoothing="floor")`. An optional `smoothing="laplace"` is provided only as a guarded sensitivity comparison.

Run from the `SpamHam` directory:

```powershell
python src/main.py
python -m testrunner
python -m unittest discover -s verification_tests -p "test_normalization_and_smoothing.py"
python src/live_demo.py
python run_experiments.py
```

On the supplied test files, the spam example reports P(spam)=1.0 (rounded), log-odds +59.318 and coverage 75/140; the ham example reports P(spam) about 3.64e-46, log-odds -104.626 and coverage 125/232. After normalization, `Free`, `free!` and `free` all give about 0.846196. The add-one comparison **must not** include words absent from both dictionaries; otherwise the provided ham example is incorrectly classified as spam. Only the two instructor samples have ground-truth labels; the other eleven cases are controlled diagnostics.
