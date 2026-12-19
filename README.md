# Flomerz Prospecting Engine

A small outbound prospecting system built with free tools only: sourcing, verification, scoring, CRM and funnel reporting. It is a self-directed practice project. I used Flomerz, an AI search app for Shopify stores, as my practice company, and I am not affiliated with it.

## The idea

When a shopper misspells a word or describes what they want, weak store search can show an empty or irrelevant page. I wanted to find Shopify stores where this happens, so that outreach can start with a fact the owner can check in seconds.

## Ideal customer profile

- Shopify stores in fashion and beauty
- A few hundred to a few thousand products
- Signal: weak search on a typo or a descriptive query
- Contact: founder, owner or head of ecommerce
- Skipped: very large brands, non-Shopify stores, very small catalogs

## How it works

1. **Sourcing:** 14 stores found through Google searches.
2. **Verification:** a Google Apps Script ([Check_Shopify.js](Check_Shopify.js)) checks each store's product list, confirms Shopify and counts products. It confirmed 13 stores; one blocked the script (HTTP 403) and I verified it by hand.
3. **Filtering:** stores with fewer than 100 products, and one brand owned by a large company, were removed. 10 stores remained.
4. **Signal testing:** each store's search was tested with a product word, the same word with one letter missing, and a descriptive sentence. One written rule labeled the results.
5. **Scoring:** up to 100 points: Shopify 10, catalog size up to 15, typo weakness up to 35, description weakness up to 40.
6. **CRM and outreach:** stores and deals are tracked in HubSpot's free CRM. I sent two short emails that said clearly I am a student running a practice project and included an opt-out line.

## Funnel

![Funnel dashboard](funnel-dashboard.png)
![Funnel in Google Sheets](funnel-sheet.png)

| Stage | Count |
|---|---|
| Sourced | 14 |
| Verified on Shopify | 14 |
| Met size rule | 10 |
| Search-tested | 10 |
| Tier 1 or 2 | 4 |
| Contacted | 2 |
| Replied | 0 |
| Meeting booked | 0 |

## What the tests showed

This is a sample of ten stores, so it shows that the method works, not what the market looks like.

- One store returned zero results for a one-letter typo.
- Four stores kept only about a quarter to a little over half of their products after a one-letter typo.
- On descriptive searches, one store failed, one was partial and the rest passed.

## Mistakes and what I changed

- My first size rule (300 products minimum) let only 4 of 13 stores through, so I widened the range and gave smaller catalogs fewer points.
- I found a result labeled as a pass that my own rule called partial, corrected it, and now check every label against the written rule before scoring.
- The script was blocked on one store, so I recorded that and verified the store manually.

## Limits

- Ten stores and two emails are far too few to measure a reply rate.
- The scoring weights are a hypothesis and need real reply data.
- Results are snapshots from 17 December 2026, run on one device.

## Tools (all free)

Google Sheets, Google Apps Script, HubSpot free CRM, Gmail, Looker Studio.

## Next steps

Send a larger, checked batch, compare scores with replies and adjust the weights, add follow-up timing, and test other categories.

## About me

Dhirendra Acharya, Business student in Kathmandu.
[Portfolio](https://dhirendracharya.vercel.app) | [LinkedIn](https://www.linkedin.com/in/acharyadhirendra)
