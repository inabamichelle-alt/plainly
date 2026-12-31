# Plainly

**Banking for all.** Plainly is a playable prototype of a fictitious European digital bank, designed by Michelle Inaba to be easy at 20 and at 75. It is not a real bank: there is no real money, no real customers and no real AI, and nothing a visitor types leaves their browser.

**Status:** stages 1 to 3 of 4 are built: everyday banking, international money and savings, and investments. The app is not published yet. It goes online when all four stages are finished.

| Folder | What is in it |
| --- | --- |
| `sdd/` | The Spec-Driven Development documents: every use case and edge case, each with a code such as SEND-E7. Start with [the first page](sdd/pages/00-index.md) |
| `app/` | The app and its tests. `app/README.md` explains each file |
| `assistant/` | The 295 prepared answers of the assistant, and how they are made |

The app was specified before it was built. The codes in the source and the tests point to the spec.

## Run it

You need [Node.js](https://nodejs.org/).

```
cd app
npm ci
node build.mjs
```

Then open `app/dist/index.html` in a browser. The whole app is that one file.

## Credits

Plainly uses free software and data, listed with their licences in [THIRD-PARTY-LICENSES.txt](THIRD-PARTY-LICENSES.txt). Everything else is by Michelle Inaba, built with AI. No licence is given to reuse it.
