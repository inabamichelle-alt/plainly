# 10. Building, checking and sources

This page explains how the spec turns into the app, how each stage is checked, and where the facts come from.

## How each stage is built

1. The stage's page is official. It can still change at any time.
2. The features of that stage are built with AI, using the codes as a checklist.
3. Every code is tested, and any that don't pass are listed.
4. The designer tries it on a phone and asks for changes, using the codes.
5. The spec is corrected if the app should differ from it, and the change log is updated. The spec exists in Notion and as .md files with the same content, so every change is made in both.
6. The stage's code is saved on GitHub, and the next stage starts.
7. When all four stages are finished and approved, the app is published on Vercel. Nothing is published before that.

## When a stage is finished

- [ ] Every use case and edge case of the stage behaves as written
- [ ] Every figure matches page 3, and still adds up after sending, receiving, converting and saving
- [ ] All seven states from page 2 exist where they apply
- [ ] The main tasks work with a screen reader, with a keyboard, and with text at 200%
- [ ] It works at 320 px wide, on a recent iPhone, a recent Android phone, and in the portfolio page
- [ ] Contrast has been measured with the final colors
- [ ] The assistant answers at least 9 out of 10 test questions correctly for the stage's topics, and shows the honest message for 20 questions it shouldn't know
- [ ] No real brand, real person's data or paid service is used. The one exception is the name WhatsApp, as a way to get a code or to share, without its logo
- [ ] Someone in their 20s and someone aged 70 or over completed the main tasks without help
- [ ] "Prototype, not a real bank" is visible

## What the spec contains

| Page | Features | Use cases | Edge cases |
| --- | --- | --- | --- |
| 2. The prototype itself | 1 |  | 10 |
| 4. Stage 1 | 13 | 106 | 120 |
| 5. Stage 2 | 10 | 68 | 68 |
| 6. Stage 3 | 5 | 35 | 43 |
| 7. Stage 4 | 8 | 42 | 52 |
| 8. Assistant | 1 | 12 | 21 |
| **Total** | **38** | **263** | **314** |

Page 9 adds 302 prepared answers, plus the glossary.

**If time is short,** these features carry the portfolio story best and should be polished first: opening an account, Home, sending money with the name check, the pause and check for scams, card controls, "Before you say yes", the investor profile in the chat, and the recommendation with its reasoning.

## Situations that cross several features

These full stories are the final test of each stage.

| Story | What it goes through | From stage |
| --- | --- | --- |
| A scammer calls and pushes Helga to move her savings | SAFE-2, SEND-2, name check, SAFE-3, SAFE-5, SAFE-6 | 1 |
| Nina's card is stolen the day before her gym payment | CARD-7, CARD-E2, SAFE-E1, BILL-1 | 1 |
| Leo splits a dinner with three friends, and one declines | REQ-3, REQ-E1, REQ-E3 | 1 |
| Marek sends a large sum home, and extra documents are needed | INTL-5, INTL-E4, INTL-4 | 2 |
| Nina prepares Lisbon: saves, checks the card, pays, sees the cost | POTS-2, TRAV-1, TRAV-3, TRAV-5 | 2 |
| Nina reads the contract for a new flat in plain words, then sees what the rent does to her money | LETT-1, LETT-2, LETT-5, SEE-5, SEE-8 | 2 |
| Nina asks "What kind of investor am I?" and invests for the first time with a plan | ASK-7, INVP-1 to 5, INVR-1 to 4, INVB-1 | 3 |
| Markets fall a week later | INVM-E1, QA-78, INVB-E5 | 3 |
| Nina wants €4,000 and learns which loan fits | LOAN-2, LOAN-E1, LOAN-E2 | 4 |
| Nina breaks her phone and claims without a receipt | CLAI-1, CLAI-E1, CLAI-3 | 4 |

## European rules that shaped the spec

Plainly is fictitious, so it isn't legally bound by these rules. They make the product credible to people who know banking. This is a design reference, not legal advice.

| Rule, as checked on 29 December 2026 | Effect on Plainly | Source |
| --- | --- | --- |
| Banks in the euro area must check the name of the person being paid, free of charge, before a euro transfer (since 9 October 2025) | The name check in SEND | [European Central Bank](https://www.ecb.europa.eu/paym/retail/instant_payments/html/instant_payments_regulation.ff.html) |
| Instant transfers can't cost more than standard ones, and customers can set their own limit | No fee, and limits on page 2 | [ING leaflet](https://assets.ing.com/m/9b6d9dda704d9eb6/original/The-EU-regulation-on-Instant-Credit-Transfers-1.pdf) |
| Payments need strong confirmation, with exceptions for small amounts | Levels of confirmation on page 2 | [Technical standard, chapter III](https://www.legislation.gov.uk/eur/2018/389/chapter/III) |
| Unauthorised payments must be refunded by the end of the next working day, even if the bank suspects carelessness (EU court, 15 October 2026) | SAFE rules | [DLA Piper](https://www.dlapiper.com/en/insights/publications/2026/10/the-duty-to-immediately-refund-unauthorised-payment-transactions) |
| New payment rules were approved on 15 December 2026. They include refunds when a scammer poses as the bank, and are expected to apply from late 2028 | SAFE-E5, and level 2 for raising limits | [Houthoff](https://www.houthoff.com/insights/news/psd3-and-psr-adopted-what-changes-for-the-payments-market/) |
| Direct debits can be returned within 8 weeks, or 13 months if never agreed to | BILL-5 and BILL-E3 | [GoCardless](https://gocardless.com/guides/sepa/protection) |
| Banking services must be accessible, with information no harder than level B2 | Words and accessibility on page 2 | [Bird & Bird](https://www.twobirds.com/en/insights/2025/european-accessibility-act-focus-on-financial-services) |
| Accessibility standard WCAG 2.2 | Touch areas, sign-in, repeated information | [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) |
| Investment questionnaires must avoid self-assessment, check for contradictions and explain automation | INVP and INVR | [ESMA guidelines](https://prod.finanssivalvonta.fi/globalassets/en/publications/supervision-releases/2023/esma35-43-3172_guidelines_on_certain_aspects_of_the_mifid_ii_suitability_requirements.pdf) |
| New consumer credit rules, with a cost warning, human review and no unrequested credit (existing contracts before 20 November 2026 are excluded) | Rules for Stage 4 | [Directive 2023/2225](https://www.skadden.com/-/media/files/publications/2025/10/eu-and-uk-drive-consumer-loan-reforms/directive_eu_2023_2225.pdf) |
| Insurance needs a short standard summary before buying | INSU-4 | [EIOPA](https://www.eiopa.europa.eu/browse/regulation-and-policy/insurance-distribution-directive-idd_en?prefLang=pl) |
| Complaints about payments are answered within 15 working days, or 35 in exceptional cases. Euro payments cost the same across the European Union as at home | HELP-4, HELP-E3, QA-194, QA-241 | [Your Europe](https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/payments-transfers-cheques/index_fr.htm) |
| Deposits are guaranteed up to €100,000 per person and per bank | SAVE-6, SAVE-E4, QA-55 | [French deposit guarantee fund](https://www.garantiedesdepots.fr/en/node/22) |
| If an investment firm can't return a client's investments, schemes cover at least €20,000 per investor, but never market losses | QA-150 | [European Commission](https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/financial-markets/securities-markets/investor-compensation-schemes_en) |
| Permission to see accounts at another bank lasts at most 180 days, then the customer renews it (checked on 30 December 2026) | LINK-1 and LINK-E1 | [Regulation (EU) 2022/2360](https://eur-lex.europa.eu/eli/reg/2022/2360) |
| Everyone living legally in the European Union has a right to a basic payment account | QA-227 | [European Commission](https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/access-bank-accounts_en?prefLang=el) |
| Protection for crypto is limited, and some people who promote investments online are paid to do it | QA-137, QA-185 | [European Banking Authority](https://www.eba.europa.eu/node/18875), [ESMA](https://www.esma.europa.eu/sites/default/files/2026-01/IE_Ireland_en_-_Finfluencers_factsheet.pdf) |

**From general knowledge, not checked against a source:** the 14-day period to cancel, the 7 working days in which a guarantee fund pays, what the European health card covers, and the 1 to 7 risk scale. They are widely used, but should be confirmed if the project page quotes them as facts. Some limits, waiting times and thresholds are design choices, not legal requirements.

## Research on people and products

- [Design guidelines of mobile apps for older adults](https://pmc.ncbi.nlm.nih.gov/articles/PMC10557006/): a review of 40 usability studies. It led to larger controls with more space, text with icons, a safe way out of every screen, simple gestures and less typing.
- [BNP Paribas, Mes Comptes](https://apps.apple.com/FR/app/id377884617), feature list in the App Store.
- [Wise features](https://www.wise.com/gb/features/) and [Wise product update, third quarter 2026](https://wise.com/campaign/mission-update-q326).
- [Nubank features](https://tecnoblog.net/responde/como-funciona-o-nubank-conheca-os-recursos-do-aplicativo-do-banco-digital/), described by Tecnoblog.
- Where people find their account information: [Wise help](https://wise.com/help/articles/2932128/how-do-i-edit-my-personal-details) and [Canaltech on Nubank](https://canaltech.com.br/apps/como-consultar-o-numero-da-agencia-e-conta-no-nubank/). Both open the profile from the top left. Nubank shows the account number just below the name. The Nubank article is from 2021, so the current screen may differ.
- Questions people ask most: the [Nubank help page](https://nubank.com.br/ajuda-e-seguranca/perguntas), Wise help, and beginner guides from justETF, Female Invest and SoFi. They shaped the list of questions on page 9. The answers were written for Plainly.
- Address formats for each country: Google's public address data, through the free google-i18n-address package.
- Towns for each postcode: [GeoNames](https://www.geonames.org/) postal codes, under the CC BY 4.0 licence, in a copy from April 2024. The credit is on the Licenses screen, in My account.
- Phone number formats of 243 countries and territories: libphonenumber-js, free under the MIT licence and made from Google's public phone data. It is built into the app and credited on the same screen.
- Example questions that taught the assistant which words people use: [BANKING77](https://github.com/PolyAI-LDN/task-specific-datasets) by PolyAI, under the CC BY 4.0 licence, and [CLINC150](https://github.com/clinc/oos-eval) by Clinc, under the CC BY 3.0 licence. The questions themselves are not in the app. Both are credited on the same screen.
- Word meanings for the assistant's very small language model: [all-MiniLM-L6-v2](https://github.com/huggingface/sentence-transformers) by sentence-transformers, under the Apache 2.0 licence, and wink-embeddings-sg-100d, under the MIT licence and made from GloVe. The small model learned from them. They are not in the app, and both are credited on the same screen.
