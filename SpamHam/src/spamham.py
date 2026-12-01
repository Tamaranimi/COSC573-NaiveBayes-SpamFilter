"""Transparent multinomial Naive Bayes classifier for COSC 573.

Default behavior retains the assignment's 1e-5 likelihood floor.
Optional add-one comparison is explicitly labeled and excludes tokens absent
from both supplied count dictionaries. Neither is a calibrated deployment model.
"""
import os
import math
import re

SMALL_NUMBER = 0.00001
TOKEN_CLEANER = re.compile(r'[^a-z0-9]')


def normalize_word(word):
    """Match the supplied count files: lowercase letters and digits only."""
    return TOKEN_CLEANER.sub('', word.lower())


def get_occurrences(filename):
    results = {}
    dir_path = os.path.dirname(os.path.realpath(__file__))
    with open(os.path.join(dir_path, '..', filename), encoding='utf-8') as file:
        for line in file:
            count, word = line.strip().split(' ')
            results[word] = int(count)
    return results


def get_words(filename):
    dir_path = os.path.dirname(os.path.realpath(__file__))
    with open(os.path.join(dir_path, '..', filename), encoding='utf-8') as file:
        return [word for line in file for word in line.split()]


class SpamHam:
    """A spam posterior predictor using supplied class-specific token counts."""

    def __init__(self, spam_file, ham_file):
        self.spam = get_occurrences(spam_file)
        self.ham = get_occurrences(ham_file)
        self.total_spam = sum(self.spam.values())
        self.total_ham = sum(self.ham.values())
        self.vocabulary = set(self.spam) | set(self.ham)

    def evaluate_from_file(self, filename):
        return self.evaluate(get_words(filename))

    def evaluate_from_input(self):
        return self.evaluate(input().split())

    def evaluate(self, words):
        """Return P(spam | words), using the original epsilon-floor method."""
        return self.evaluate_details(words)['spam_probability']

    def evaluate_details(self, words, smoothing='floor'):
        """Return posterior, spam/ham log odds, and recognized-token coverage.

        smoothing='floor': assignment floor, epsilon=1e-5.
        smoothing='laplace': optional alpha=1 comparison on the combined
          observed vocabulary; excludes absent-from-both tokens before scoring.
        """
        if smoothing not in ('floor', 'laplace'):
            raise ValueError('smoothing must be floor or laplace')

        tokens = [normalize_word(word) for word in words]
        tokens = [word for word in tokens if word]
        recognized = [word for word in tokens if word in self.vocabulary]
        log_spam = math.log(0.5)
        log_ham = math.log(0.5)

        if smoothing == 'laplace':
            vocab_size = len(self.vocabulary)
            spam_denom = self.total_spam + vocab_size
            ham_denom = self.total_ham + vocab_size
        for word in recognized:
            if smoothing == 'laplace':
                p_spam = (self.spam.get(word, 0) + 1) / spam_denom
                p_ham = (self.ham.get(word, 0) + 1) / ham_denom
            else:
                p_spam = max(self.spam.get(word, 0) / self.total_spam, SMALL_NUMBER)
                p_ham = max(self.ham.get(word, 0) / self.total_ham, SMALL_NUMBER)
            log_spam += math.log(p_spam)
            log_ham += math.log(p_ham)

        # Positive log_odds favors spam; evaluate sigmoid without overflow.
        log_odds = log_spam - log_ham
        if log_odds >= 0:
            p = 1.0 / (1.0 + math.exp(-log_odds))
        else:
            z = math.exp(log_odds)
            p = z / (1.0 + z)
        return {
            'spam_probability': p,
            'log_odds_spam_vs_ham': log_odds,
            'tokens': len(tokens),
            'recognized_tokens': len(recognized),
            'ignored_tokens': len(tokens) - len(recognized),
            'smoothing': smoothing,
        }
