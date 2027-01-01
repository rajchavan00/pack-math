// All weights are whole grams. Keep costs in integer paise until display.
function bestBasket(packs, target, extra) {
  if (![target, extra].every(Number.isInteger) || target < 1 || target > 50000 ||
      extra < 0 || extra > 50000) {
    throw Error("Enter 1–50,000 g required and 0–50,000 g extra.");
  }
  if (!Array.isArray(packs) || packs.length < 1 || packs.length > 12) {
    throw Error("Choose between 1 and 12 pack options.");
  }
  for (const {grams, paise} of packs) {
    if (!Number.isInteger(grams) || grams < 1 || grams > 100000 ||
        !Number.isInteger(paise) || paise < 1 || paise > 100000000) {
      throw Error("Each pack needs 1–100,000 whole grams and ₹0.01–₹10,00,000.");
    }
  }
  const limit = target + extra;
  const cost = new Float64Array(limit + 1).fill(Infinity);
  const last = new Int8Array(limit + 1);
  cost[0] = 0;
  let best = -1;
  for (let weight = 1; weight <= limit; weight++) {
    for (let i = 0; i < packs.length; i++) {
      const {grams, paise} = packs[i];
      if (grams > weight) continue;
      const candidate = cost[weight - grams] + paise;
      if (candidate < cost[weight]) {
        cost[weight] = candidate;
        last[weight] = i;
      }
    }
    // Visiting weights in order breaks equal-cost ties in favour of less surplus.
    if (weight >= target && Number.isFinite(cost[weight]) &&
        (best === -1 || cost[weight] < cost[best])) best = weight;
  }
  if (best === -1) return null;
  const counts = packs.map(() => 0);
  for (let weight = best; weight > 0;) {
    const i = last[weight];
    counts[i]++;
    weight -= packs[i].grams;
  }
  return {counts, grams: best, paise: cost[best]};
}

if (typeof module !== "undefined") module.exports = bestBasket;
