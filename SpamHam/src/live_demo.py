"""Presentation-day demo; run from SpamHam/: python src/live_demo.py
Demonstrates the default floor, token normalization, coverage and log-odds.
"""
from spamham import SpamHam, get_words

model = SpamHam('spamcount.txt', 'hamcount.txt')

def show(label, words, mode='floor'):
    r = model.evaluate_details(words, smoothing=mode)
    cls = ('SPAM' if r['spam_probability'] > 0.5 else
           'HAM' if r['spam_probability'] < 0.5 else 'TIE')
    print(f'{label:28} | {mode:7} | P(spam)={r["spam_probability"]:.12g}'
          f' | log-odds={r["log_odds_spam_vs_ham"]:+.3f}'
          f' | recognized={r["recognized_tokens"]}/{r["tokens"]}'
          f' | {cls}')

if __name__ == '__main__':
    print('COSC 573 — Naive Bayes spam filter (two class priors = 0.5)')
    show('Instructor spam', get_words('spamesim.txt'))
    show('Instructor ham', get_words('hamesim.txt'))
    for text in ['free', 'Free', 'free!', 'free money', 'linux listinfo']:
        show(repr(text), text.split())
    print('\nControlled smoothing sensitivity (unseen-both tokens excluded):')
    show('Ham, add-one guarded', get_words('hamesim.txt'), 'laplace')
    print('\nEnter a message to try (empty input to finish):')
    while True:
        text = input('Email > ').strip()
        if not text:
            break
        show('Your message', text.split())
