import unittest
from src.spamham import SpamHam, get_words

class RevisedModelTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.m = SpamHam('spamcount.txt', 'hamcount.txt')

    def test_training_vocabulary_compatible_normalization(self):
        base = self.m.evaluate(['free'])
        self.assertAlmostEqual(self.m.evaluate(['Free']), base)
        self.assertAlmostEqual(self.m.evaluate(['free!']), base)

    def test_labeled_examples_default(self):
        self.assertGreater(self.m.evaluate(get_words('spamesim.txt')), 0.5)
        self.assertLess(self.m.evaluate(get_words('hamesim.txt')), 0.5)

    def test_details_coverage(self):
        a = self.m.evaluate_details(get_words('spamesim.txt'))
        b = self.m.evaluate_details(get_words('hamesim.txt'))
        self.assertEqual((a['recognized_tokens'], a['tokens']), (75, 140))
        self.assertEqual((b['recognized_tokens'], b['tokens']), (125, 232))
        self.assertAlmostEqual(a['log_odds_spam_vs_ham'], 59.318217, places=5)
        self.assertAlmostEqual(b['log_odds_spam_vs_ham'], -104.626494, places=5)

    def test_add_one_skips_unseen_both(self):
        b = self.m.evaluate_details(get_words('hamesim.txt'), smoothing='laplace')
        self.assertLess(b['spam_probability'], 0.5)
        self.assertAlmostEqual(b['log_odds_spam_vs_ham'], -109.203176, places=5)

if __name__ == '__main__':
    unittest.main()
