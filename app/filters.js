// Filtering and sorting for the deal list. Pure functions over DEALS:
// no DOM reads here, so the rules are easy to check on their own.
function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

function savedOf(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

function money(amount) {
  return "$" + (Number.isInteger(amount) ? String(amount) : amount.toFixed(2));
}

// Best first: new lows before strong prices, strong before routine,
// and the overstated-anchor deals last; inside each group, bigger
// discount first. That keeps the first screen honest and exciting.
const SIGNAL_RANK = { "new-low": 0, "strong": 1, "routine": 2, "inflated": 3 };

const SIGNAL_TEXT = {
  "new-low": "NEW LOW",
  "strong": "STRONG PRICE",
  "routine": "ROUTINE SALE",
  "inflated": "CHECK THE ANCHOR"
};

function sortDeals(list, sortKey) {
  const sorted = list.slice();
  const key = ["best", "discount", "savings", "price-asc", "price-desc"].includes(sortKey) ? sortKey : "best";
  if (key === "best") {
    sorted.sort(function (a, b) {
      const rank = SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal];
      return rank !== 0 ? rank : discountOf(b) - discountOf(a);
    });
  } else if (key === "discount") {
    sorted.sort(function (a, b) { return discountOf(b) - discountOf(a); });
  } else if (key === "savings") {
    sorted.sort(function (a, b) { return savedOf(b) - savedOf(a); });
  } else if (key === "price-asc") {
    sorted.sort(function (a, b) { return a.sale - b.sale; });
  } else if (key === "price-desc") {
    sorted.sort(function (a, b) { return b.sale - a.sale; });
  }
  return sorted;
}

function filterDeals(all, state) {
  const needle = state.q.trim().toLowerCase();
  const kept = all.filter(function (d) {
    if (needle && (d.name + " " + d.store + " " + d.category).toLowerCase().indexOf(needle) === -1) return false;
    if (state.cat !== "all" && d.category !== state.cat) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (discountOf(d) < state.mind) return false;
    return true;
  });
  return sortDeals(kept, state.sort);
}

function uniqueValues(field) {
  return Array.from(new Set(DEALS.map(function (d) { return d[field]; }))).sort();
}
