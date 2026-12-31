# How the assistant finds an answer

There is no AI service. The assistant only gives answers that were written beforehand (`src/answers.json`). Two things that were learned beforehand choose the answer, and `src/match.js` puts them together. Nothing is sent anywhere.

- `src/match.json`: how much each word in a question speaks for each answer. Good at exact words.
- `src/mind.json`, read by `src/mind.js`: a very small language model of our own (12,000 words, about 1 MB). It knows which words mean almost the same, so it also understands wording that is in no example. It learned from a bigger open model, which isn't in the app.

- `phrases.txt`: our own example questions. Each line starts with the number of the answer (`52` is QA-52, `OFF` is "nothing to do with the bank"), then `|`, then examples separated by `;`. Add new ways of asking here.
- `data.mjs`: which topics of the two public collections belong to which of our answers.
- `train.mjs`: learns the table and writes `src/match.json`. It takes about 20 seconds. `STAGE` must be the same as in `src/assistant.js`.
- `../src/words.js`: how a question is cut into words, word pairs and related words. Training and the app both use it, so train again after changing it.

## Train again

1. Put the public collections in one folder, for example `/tmp/matchdata`:
   - BANKING77 by PolyAI (Creative Commons Attribution 4.0): `train.csv` and `test.csv` from https://github.com/PolyAI-LDN/task-specific-datasets, folder `banking_data`
   - CLINC150 by Clinc (Creative Commons Attribution 3.0): `data_full.json` from https://github.com/clinc/oos-eval, folder `data`
2. `MATCH_DATA=/tmp/matchdata node matcher/train.mjs`
3. For the small model, also put in that folder:
   - `onnx/`: the open model all-MiniLM-L6-v2 (Apache 2.0), from https://chroma-onnx-models.s3.amazonaws.com/all-MiniLM-L6-v2/onnx.tar.gz
   - `package/`: word vectors from the npm package `wink-embeddings-sg-100d` (MIT, made from GloVe), with `npm pack`
   - and install `pip install numpy onnxruntime tokenizers jax optax`
4. `node matcher/mind-1-examples.mjs`, then `python3 matcher/mind-2-practice.py`, `python3 matcher/mind-3-train.py` and `python3 matcher/mind-4-pack.py`, all with `MATCH_DATA` set. About 8 minutes together. A new or removed answer needs this too.
5. `node test/assistant-fresh.mjs /tmp/matchdata` measures the result. The test questions of the collections are never used for training.

The questions of the two collections are not in this folder or in the app. Their authors are credited on the Licenses screen.

## Measuring honestly

Write new questions by topic before looking at what the assistant gets wrong, and count them once. After that they are examples to learn from, and no longer a test. `test/questions.json` says for each set whether it was used for tuning.
