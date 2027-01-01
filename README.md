# Pack Math

[Open the grocery calculator](https://rajchavan00.github.io/pack-math/) · [Solver](model.js) · [Tests](test.js)

**The ₹149 kilo pack has the best unit price. I only need 650 g.** Buying a 250 g pack and a 400 g pack costs ₹104 and leaves nothing over. That’s ₹45 less at checkout.

## Why this question came up

The [ACCC guide to grocery unit pricing](https://www.accc.gov.au/consumers/pricing/unit-prices-for-groceries) explains how to compare different sizes on a common basis. Looking at a [quick-commerce price comparison project](https://github.com/krabhi4/compare-quick-commerce-prices) raised a second question for me. Once I have the prices, which combination should go into the basket?

## Try the example

The [editable inputs](index.html) are synthetic prices for three sizes of the same product. The objective is the lowest total cost that meets the target without exceeding a chosen surplus.

| Pack | Weight | Price | Price per kg |
| --- | ---: | ---: | ---: |
| A | 250 g | ₹42 | ₹168 |
| B | 400 g | ₹62 | ₹155 |
| C | 1,000 g | ₹149 | ₹149 |

- **650 g required, up to 350 g extra.** A + B costs ₹104. Buying only B costs ₹124 for 800 g.
- **700 g required, up to 100 g extra.** Two B packs cost ₹124.
- **700 g required, up to 50 g extra.** Three A packs cost ₹126. The tighter limit costs ₹2 more and reduces surplus by 50 g.

## Why dynamic programming?

Taking the pack with the lowest unit price first can lock in a large surplus. I calculate the minimum cost for each reachable weight, starting from zero. For each weight, I try every pack that fits and keep the last pack of the lowest-cost combination. Walking backwards from the winning weight reconstructs the shopping list.

The solver scans feasible weights from lightest to heaviest, so ties favour less surplus. With *k* pack sizes and upper weight *W* in grams, this costs O(kW) time and O(W) space. The input limits cap *W* at 100,000. Costs use integer paise.

## Scope and end goal

Use the result to decide how much extra stock is worth taking home. This assumes interchangeable products, unlimited stock and flat per-pack prices. Enter final prices yourself. The tool leaves out delivery fees, multi-buy offers and the future value of leftovers.

## Run and check

Open `index.html` alongside `model.js` in a browser. Edits stay in the tab. Run `node test.js` with Node.js 18+ and no packages. The tests compare the solver with exhaustive enumeration for 120 small scenarios, verify reconstructed totals and cover invalid inputs and impossible baskets.
