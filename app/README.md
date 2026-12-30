# Plainly, Stage 1: everyday banking

A fictitious bank as one self-contained web page. Nothing is sent anywhere, and it costs nothing to run.
The specification is `/mnt/project-files/sdd/` (page 4 is this stage, page 3 the demo data, page 2 the rules). Codes such as SEND-E7 in the source and tests refer to it.

- `dist/index.html`: the finished app. Put this one file on any host.
- `src/`: source. `data.js` demo data, `store.js` state and money actions, `assistant.js` question matching, `answers.json` a copy of `/mnt/project-files/assistant/answers.json`, `screens/` one file per area.
- `src/addresses.js`: address formats of 250 countries, made by `tools/addresses.py` from Google's public address data (google-i18n-address, BSD licence). `src/address.jsx` is the one address form, used in account opening and My account.
- `src/postcodes.json`: postcode, town and region for 12 countries, made by `tools/postcodes.py` from GeoNames (CC BY 4.0, credit is on the About screen). It sits last on the page, so the app starts before it arrives. `src/lookup.js` reads it; nothing is sent anywhere.
- `src/codes.jsx`: secret codes. They are never shown inside Plainly. The visitor chooses SMS or WhatsApp, and the code arrives in a simulated messages app (real messages would cost money). Used in account opening and in My account.
- `src/phone.jsx`: the phone form. The formats of 243 countries and territories come from the free package `libphonenumber-js` (MIT, made from Google's public phone data, credit is on the About screen). It is built into the page; nothing is sent anywhere.
- `src/plainly-sans.woff2`: the typeface. It is Atkinson Hyperlegible Next with a plain zero instead of the crossed one, made by `tools/plain-zero.py` (SIL Open Font License, in `src/plainly-sans-LICENSE.txt`).
- Build: copy this folder to a local disk, `npm install`, `node build.mjs`.
- Tests (need Chrome): `node test/run.mjs [code ...]` behaviour, `node test/layout.mjs` every screen at 320 and 390 px with text up to 200%, `node test/assistant.mjs` and `assistant2.mjs` question matching, `node test/phones.mjs` the phone formats of every country, `node test/addresses.mjs` the address form in every country, `node test/sandbox.mjs` private preview, `sh test/coverage.sh` codes without a test.
- When `data.js` changes shape, raise `VERSION` there so saved data in browsers starts fresh.
- Later stages: set `STAGE` in `assistant.js` and remove the QA-3 and QA-31 overrides.
