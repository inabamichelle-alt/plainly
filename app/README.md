# Plainly, Stages 1 and 2: everyday banking, international money and savings

A fictitious bank as one self-contained web page. Nothing is sent anywhere, and it costs nothing to run.
The specification is `/mnt/project-files/sdd/` (page 4 is Stage 1, page 5 is Stage 2, page 3 the demo data, page 2 the rules). Codes such as SEND-E7 in the source and tests refer to it.

- `dist/index.html`: the finished app. Put this one file on any host.
- `src/`: source. `data.js` demo data, `store.js` state and money actions, `assistant.js` the assistant's conversation, `answers.json` a copy of `/mnt/project-files/assistant/answers.json`, `screens/` one file per area.
- "Before you say yes": `src/future.js` (the next 12 months with and without a choice, and how a sentence such as "a sofa for €900" is read), `src/letters.js` (sample letters, each explanation points to its clause), screens `decide` and `letter`. `node test/future.mjs` checks the sums and the reading without a browser.
- Stage 2 lives in `src/world.js` (currencies, fees, countries, arrival dates), `src/saving.js` (pots, interest, early closing, the guarantee) and `src/screens/`: `fx` currencies, `abroad` transfers abroad, `travel`, `grow` pots and savings, `together` shared account, `young`, `link` other banks. Rates, bank details and companies are invented.
- `matcher/`: teaches the assistant which words belong to which answer, and writes `src/match.json`. See `matcher/README.md`. It learns from two free collections, BANKING77 (CC BY 4.0) and CLINC150 (CC BY 3.0), credited on the Licenses screen.
- `src/addresses.js`: address formats of 250 countries, made by `tools/addresses.py` from Google's public address data (google-i18n-address, BSD licence). `src/address.jsx` is the one address form, used in account opening and My account.
- `src/postcodes.json`: postcode, town and region for 12 countries, made by `tools/postcodes.py` from GeoNames (CC BY 4.0, credit is on the Licenses screen in My account). It sits last on the page, so the app starts before it arrives. `src/lookup.js` reads it; nothing is sent anywhere.
- `src/codes.jsx`: secret codes. They are never shown inside Plainly. The visitor chooses SMS or WhatsApp, and the code arrives in a simulated messages app (real messages would cost money). Used in account opening and in My account.
- `src/share.jsx`: every Share button. Email, SMS and WhatsApp are simulated, and Copy the text really copies. Nothing is sent.
- `src/phone.jsx`: the phone form. The formats of 243 countries and territories come from the free package `libphonenumber-js` (MIT, made from Google's public phone data, credit is on the Licenses screen). It is built into the page; nothing is sent anywhere.
- `src/plainly-sans.woff2`: the typeface. It is Atkinson Hyperlegible Next with a plain zero instead of the crossed one, made by `tools/plain-zero.py` (SIL Open Font License, in `src/plainly-sans-LICENSE.txt`).
- Build: copy this folder to a local disk, `npm install`, `node build.mjs`.
- Tests (need Chrome): `node test/run.mjs [code ...]` behaviour (all of them: run `1/3`, `2/3` and `3/3` at the same time, about a minute), `node test/layout.mjs '320 2' a` every screen at 320 or 390 px with text up to 200% (`b` is the later steps and rarer states), `node test/assistant.mjs`, `assistant2.mjs` and `assistant-stage2.mjs` question matching, `node test/assistant-fresh.mjs` the assistant's score on newly worded questions, `node test/phones.mjs` the phone formats of every country, `node test/addresses.mjs` the address form in every country, `node test/sandbox.mjs` private preview, `sh test/coverage.sh` codes without a test.
- When `data.js` changes shape, raise `VERSION` there so saved data in browsers starts fresh.
- Later stages: set `STAGE` in `assistant.js` and in `matcher/train.mjs`, add example questions to `matcher/phrases.txt`, train again, and remove the QA-3 override when investing is added (Stage 3).
