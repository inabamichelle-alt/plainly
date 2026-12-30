# How the assistant finds an answer

There is no AI service. The assistant only gives answers that were written beforehand (`src/answers.json`). What is learned is how much each word in a question speaks for each answer. That table is `src/match.json`, and the page reads it with `src/match.js`. Nothing is sent anywhere.

- `phrases.txt`: our own example questions. Each line starts with the number of the answer (`52` is QA-52, `OFF` is "nothing to do with the bank"), then `|`, then examples separated by `;`. Add new ways of asking here.
- `data.mjs`: which topics of the two public collections belong to which of our answers.
- `train.mjs`: learns the table and writes `src/match.json`. It takes about 20 seconds. `STAGE` must be the same as in `src/assistant.js`.
- `../src/words.js`: how a question is cut into words, word pairs and related words. Training and the app both use it, so train again after changing it.

## Train again

1. Put the public collections in one folder, for example `/tmp/matchdata`:
   - BANKING77 by PolyAI (Creative Commons Attribution 4.0): `train.csv` and `test.csv` from https://github.com/PolyAI-LDN/task-specific-datasets, folder `banking_data`
   - CLINC150 by Clinc (Creative Commons Attribution 3.0): `data_full.json` from https://github.com/clinc/oos-eval, folder `data`
2. `MATCH_DATA=/tmp/matchdata node matcher/train.mjs`
3. `node test/assistant-fresh.mjs /tmp/matchdata` measures the result. The test questions of the collections are never used for training.

The questions of the two collections are not in this folder or in the app. Their authors are credited on the Licenses screen.

## Measuring honestly

Write new questions by topic before looking at what the assistant gets wrong, and count them once. After that they are examples to learn from, and no longer a test. `test/questions.json` says for each set whether it was used for tuning.
