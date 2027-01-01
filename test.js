const assert = require("node:assert/strict");
const solve = require("./model");
const packs = [{grams:250, paise:4200}, {grams:400, paise:6200}, {grams:1000, paise:14900}];
assert.deepEqual(solve(packs, 650, 350), {counts:[1,1,0], grams:650, paise:10400});
assert.equal(solve(packs, 700, 100).paise, 12400);
assert.equal(solve(packs, 700, 50).paise, 12600);
assert.equal(solve(packs, 700, 0), null);
assert.throws(() => solve(packs, 0, 10));
assert.throws(() => solve([{grams:0, paise:15}], 1, 0));
assert.throws(() => solve(packs, 1, 50001));

// Independently enumerate small baskets, including equal-price alternatives.
const small = [{grams:3, paise:5}, {grams:5, paise:7}, {grams:6, paise:7}];
for (let target = 1; target <= 20; target++) {
  for (let extra = 0; extra <= 5; extra++) {
    const options = [];
    for (let a = 0; a <= 8; a++) {
      for (let b = 0; b <= 5; b++) {
        for (let c = 0; c <= 4; c++) {
          const grams = 3*a + 5*b + 6*c;
          if (grams >= target && grams <= target + extra) {
            options.push({grams, paise:5*a + 7*b + 7*c});
          }
        }
      }
    }
    options.sort((x,y) => x.paise - y.paise || x.grams - y.grams);
    const found = solve(small, target, extra);
    assert.deepEqual(found && {grams:found.grams, paise:found.paise}, options[0] ?? null);
    if (found) {
      for (const key of ["grams", "paise"]) {
        const total = found.counts.reduce((sum,n,i) => sum + n * small[i][key], 0);
        assert.equal(total, found[key]);
      }
    }
  }
}
