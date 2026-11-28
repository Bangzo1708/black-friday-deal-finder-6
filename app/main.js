// Bargain Beacon startup: fill the filters, paint the stats and the
// comparison table, then render the deal list and keep it live as the
// shopper types or changes a filter. Everything runs from local files;
// the page makes no network request of its own.
// A screenshot preset can be passed in the address bar, e.g.
//   ?q=airpods&cat=Audio        search for "airpods" in Audio
//   ?scroll=compare             jump to the comparison table
//   ?scroll=how                 jump to how-a-deal-is-checked
function readControls() {
  const valueOf = function (id, fallback) {
    const el = document.getElementById(id);
    return el ? el.value : fallback;
  };
  return {
    q: valueOf("search", ""),
    cat: valueOf("cat-filter", "all"),
    store: valueOf("store-filter", "all"),
    mind: Number(valueOf("min-discount", "0")),
    sort: valueOf("sort", "best")
  };
}

function fillFilterOptions() {
  const catSel = document.getElementById("cat-filter");
  if (catSel) uniqueValues("category").forEach(function (c) {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    catSel.appendChild(opt);
  });
  const storeSel = document.getElementById("store-filter");
  if (storeSel) uniqueValues("store").forEach(function (s) {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s;
    storeSel.appendChild(opt);
  });
}

function renderStats() {
  const totalSaved = DEALS.reduce(function (sum, d) { return sum + savedOf(d); }, 0);
  const set = function (id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  set("stat-deals", String(DEALS.length));
  set("stat-stores", String(uniqueValues("store").length));
  set("stat-newlow", String(DEALS.filter(function (d) { return d.signal === "new-low"; }).length));
  set("stat-saved", money(Math.round(totalSaved)));
}

function applyPreset() {
  const params = new URLSearchParams(location.search);
  const setValue = function (id, value) {
    if (value === null) return;
    const el = document.getElementById(id);
    if (el) el.value = value;
  };
  setValue("search", params.get("q"));
  setValue("cat-filter", params.get("cat"));
  setValue("store-filter", params.get("store"));
  setValue("min-discount", params.get("mind"));
  setValue("sort", params.get("sort"));
  return params.get("scroll");
}

function initBeacon() {
  fillFilterOptions();
  renderStats();
  renderCompare();
  const scrollTarget = applyPreset();
  ["search", "cat-filter", "store-filter", "min-discount", "sort"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", function () { renderDealList(filterDeals(DEALS, readControls())); });
  });
  renderDealList(filterDeals(DEALS, readControls()));
  document.title = "Bargain Beacon — " + DEALS.length + " real Black Friday deals 2026";
  if (scrollTarget === "compare" || scrollTarget === "how") {
    const target = document.getElementById(scrollTarget === "compare" ? "compare-section" : "how-section");
    if (target) target.scrollIntoView();
  }
}

document.addEventListener("DOMContentLoaded", initBeacon);
