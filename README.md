# COSC 573 — Naive Bayes Spam Filter

A Python implementation and experimental study of a **two-class multinomial Naive Bayes spam filter**, developed for COSC 573 (Artificial Intelligence), Bowie State University, Fall 2026.

**Project team:** Sola Famakin · Ngulefeh Fuanyi · Nimi Kenanagha

The project builds on the educational `SpamHam` starter package and supplied spam/ham word-count files. It includes the classifier, instructor tests, additional verification tests, controlled diagnostic experiments, a research paper, and presentation materials.

## Method

- **Training inputs:** `SpamHam/spamcount.txt` and `SpamHam/hamcount.txt`, containing class-specific word frequencies rather than individual labeled training messages.
- **Class priors:** `P(spam) = P(ham) = 0.5`, because message-level prior frequencies were not provided.
- **Default likelihood method:** For each *recognized* token, the class-relative word frequency is floored at `1e-5`. This is **not** normalized Laplace smoothing.
- **Preprocessing:** Whitespace-separated input tokens are lowercased and stripped of characters other than `a–z` and `0–9`. Empty tokens and tokens absent from both word-count dictionaries are skipped. This is simple token cleanup, not a full natural-language tokenizer.
- **Inference:** Class scores are accumulated in the log domain; a numerically stable logistic calculation produces `P(spam | message)`. A result above 0.5 favors spam, below 0.5 favors ham, and exactly 0.5 is a tie.
- **Optional comparison:** `SpamHam.evaluate_details(words, smoothing='laplace')` applies guarded add-one smoothing over the observed combined vocabulary for sensitivity analysis. It does **not** replace the default floor-based classifier.

Implementation: [`SpamHam/src/spamham.py`](SpamHam/src/spamham.py). The public `SpamHam.evaluate(words)` method returns the spam posterior; `evaluate_details` also reports log-odds and recognized-token coverage.

## Requirements

- Python 3; no third-party Python packages are required for the classifier or experiment scripts.
- A PDF viewer for the paper; PowerPoint-compatible software for the presentation.
- **Optional:** MiKTeX or another pdfLaTeX distribution to compile the paper's editable LaTeX source.

## Run, test, and demonstrate

Open PowerShell or a terminal **at the repository root**:

```powershell
cd SpamHam
python src/main.py
python -m testrunner
python -m unittest discover -s verification_tests -v
python run_experiments.py
python src/live_demo.py
```

On a system where `python` is unavailable, use `python3` or `py -3` as appropriate. The live demo is interactive: enter a short message at the `Email >` prompt, or press Enter on a blank line to exit.

Run the paper asset script separately from the **repository root**:

```powershell
cd paper
python regenerate_assets.py
```

See [`paper/README.md`](paper/README.md) for LaTeX compilation instructions. Run the paper command **after returning to the repository root**; do not run `cd paper` while still inside `SpamHam`.

## Recorded results and scope

| Instructor-provided example | P(spam) | Classification |
|---|---:|---|
| `spamesim.txt` | `1.0` (floating-point rounded) | Spam |
| `hamesim.txt` | approximately `3.64e-46` | Ham |

- **Instructor tests:** 2 of 2 passed in the recorded verification.
- **Additional regression tests:** 4 of 4 passed in the recorded verification, covering normalization, supplied examples, token coverage, and guarded add-one smoothing.
- **Main experiment:** 13 cases — the two supplied labeled examples and **11 constructed diagnostics**.
- **Additional limitation probes:** five constructed examples are recorded separately in [`paper/limitation_probes.csv`](paper/limitation_probes.csv); they are not a labeled accuracy benchmark.
- **Word counts:** spam has 6,245 distinct words / 75,268 occurrences; ham has 16,207 distinct words / 290,673 occurrences.

**These checks demonstrate the behavior of the supplied examples and controlled inputs; they do not establish precision, recall, F1, or generalization accuracy on an independent real-world email dataset.** A posterior displayed as `1.0` can result from floating-point rounding and should not be interpreted as logical certainty.

## Repository structure

| Path | Contents |
|---|---|
| [`SpamHam/src/spamham.py`](SpamHam/src/spamham.py) | Naive Bayes classifier, normalization, likelihood options, detailed predictions |
| [`SpamHam/src/main.py`](SpamHam/src/main.py) | Prints the supplied spam and ham example probabilities |
| [`SpamHam/src/live_demo.py`](SpamHam/src/live_demo.py) | Interactive presentation demonstration |
| [`SpamHam/test/`](SpamHam/test/) and [`SpamHam/testrunner/`](SpamHam/testrunner/) | Instructor testing infrastructure |
| [`SpamHam/verification_tests/`](SpamHam/verification_tests/) | Four additional regression tests |
| [`SpamHam/run_experiments.py`](SpamHam/run_experiments.py) | Thirteen-case experiment runner |
| [`SpamHam/experiment_results/`](SpamHam/experiment_results/) | Recorded experiment classifications, word likelihoods, and summary |
| [`SpamHam/README.md`](SpamHam/README.md) and [`SpamHam/PROJECT_NOTES.md`](SpamHam/PROJECT_NOTES.md) | Implementation and execution notes |
| [`paper/COSC573_NaiveBayes_Paper.pdf`](paper/COSC573_NaiveBayes_Paper.pdf) | Final nine-page research paper |
| [`paper/COSC573_NaiveBayes_Paper.tex`](paper/COSC573_NaiveBayes_Paper.tex) | Editable LaTeX manuscript |
| [`paper/regenerate_assets.py`](paper/regenerate_assets.py) | Recreates derived paper data files from saved experiment outputs |
| [`presentation/COSC573_NaiveBayes_Presentation.pptx`](presentation/COSC573_NaiveBayes_Presentation.pptx) | Final presentation slides |
| [`presentation/COSC573_NaiveBayes_Presentation.pdf`](presentation/COSC573_NaiveBayes_Presentation.pdf) | PDF copy of slides |

## Limitations

The word-count files do not supply message-level priors or an independent evaluation corpus. Tokenization handles case and punctuation but does not model syntax, negation, context, obfuscation, or changing vocabulary. Tokens absent from both dictionaries provide no evidence under the implemented scoring policy. The fixed probability floor is pragmatic rather than a normalized word distribution. The optional guarded add-one comparison is exploratory, not a validated production configuration.

## Sources and attribution

- Educational starter archive: [SpamHam.zip](https://materiaalit.github.io/intro-to-ai/files/tests/SpamHam.zip), from [Introduction to AI course materials](https://materiaalit.github.io/intro-to-ai/).
- Supplied word-count data are attributed by the assignment to [Apache SpamAssassin](https://spamassassin.apache.org/).
- Russell, S. J., & Norvig, P. *Artificial Intelligence: A Modern Approach* (4th ed.), Pearson — background on probabilistic reasoning and naive Bayes.
- Raschka, S. *Naive Bayes and Text Classification I — Introduction and Theory*. [arXiv:1410.5329](https://arxiv.org/abs/1410.5329).
- Sahami, M., Dumais, S., Heckerman, D., & Horvitz, E. (1998). *A Bayesian Approach to Filtering Junk E-Mail*. [AAAI workshop paper](https://cdn.aaai.org/Workshops/1998/WS-98-05/WS98-05-009.pdf).

The repository contains educational starter materials. Consult the original sources for applicable reuse terms. The textbook itself is **not** included.
