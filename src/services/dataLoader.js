import vocabUnit1 from '../data/vocabulary/unit1.json';
import vocabUnit2 from '../data/vocabulary/unit2.json';
import vocabUnit3 from '../data/vocabulary/unit3.json';
import vocabUnit4 from '../data/vocabulary/unit4.json';
import vocabUnit5 from '../data/vocabulary/unit5.json';
import vocabUnit6 from '../data/vocabulary/unit6.json';
import vocabUnit7 from '../data/vocabulary/unit7.json';
import vocabUnit8 from '../data/vocabulary/unit8.json';
import vocabUnit9 from '../data/vocabulary/unit9.json';
import vocabUnit10 from '../data/vocabulary/unit10.json';
import vocabUnit11 from '../data/vocabulary/unit11.json';
import vocabUnit12 from '../data/vocabulary/unit12.json';

import gramUnit1 from '../data/grammar/unit1.json';
import gramUnit2 from '../data/grammar/unit2.json';
import gramUnit3 from '../data/grammar/unit3.json';
import gramUnit4 from '../data/grammar/unit4.json';
import gramUnit5 from '../data/grammar/unit5.json';
import gramUnit6 from '../data/grammar/unit6.json';
import gramUnit7 from '../data/grammar/unit7.json';
import gramUnit8 from '../data/grammar/unit8.json';
import gramUnit9 from '../data/grammar/unit9.json';
import gramUnit10 from '../data/grammar/unit10.json';
import gramUnit11 from '../data/grammar/unit11.json';
import gramUnit12 from '../data/grammar/unit12.json';

const data = {
  vocabulary: {
    1: vocabUnit1,
    2: vocabUnit2,
    3: vocabUnit3,
    4: vocabUnit4,
    5: vocabUnit5,
    6: vocabUnit6,
    7: vocabUnit7,
    8: vocabUnit8,
    9: vocabUnit9,
    10: vocabUnit10,
    11: vocabUnit11,
    12: vocabUnit12,
  },
  grammar: {
    1: gramUnit1,
    2: gramUnit2,
    3: gramUnit3,
    4: gramUnit4,
    5: gramUnit5,
    6: gramUnit6,
    7: gramUnit7,
    8: gramUnit8,
    9: gramUnit9,
    10: gramUnit10,
    11: gramUnit11,
    12: gramUnit12,
  },
};

export function getQuestions(category, unitNum) {
  return data[category]?.[unitNum] || [];
}
