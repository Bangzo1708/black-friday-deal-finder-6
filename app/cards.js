// Deal cards: one row per deal, every fact a shopper needs on one line.
// The card is built with DOM calls, never innerHTML, so a product name
// can never break the page. Fields, in order: verdict badge, category
// and store, product name, sale price / usual price / discount, saving,
// evidence, source and check day, note, store link.
function cardFor(deal) {
  const pct = discountOf(deal);
  const card = document.createElement("article");
  card.className = "deal-card signal-" + deal.signal;
  card.setAttribute("data-deal-id", deal.id);

  const badge = document.createElement("span");
  badge.className = "signal-badge";
  badge.textContent = SIGNAL_TEXT[deal.signal];
  card.appendChild(badge);

  const cat = document.createElement("p");
  cat.className = "deal-cat";
  cat.textContent = deal.category + "  \u00b7  " + deal.store;
  card.appendChild(cat);

  const name = document.createElement("h3");
  name.className = "deal-name";
  name.textContent = deal.name;
  card.appendChild(name);

  const prices = document.createElement("p");
  prices.className = "deal-prices";
  const sale = document.createElement("strong");
  sale.className = "sale-price";
  sale.textContent = money(deal.sale);
  prices.appendChild(sale);
  const was = document.createElement("s");
  was.className = "was-price";
  was.textContent = money(deal.was);
  prices.appendChild(was);
  const off = document.createElement("span");
  off.className = "off-badge";
  off.textContent = "-" + pct + "%";
  prices.appendChild(off);
  card.appendChild(prices);

  const save = document.createElement("p");
  save.className = "deal-save";
  save.textContent = "You save " + money(savedOf(deal)) + " (" + pct + "% off)";
  card.appendChild(save);

  const proof = document.createElement("p");
  proof.className = "deal-proof";
  proof.textContent = deal.evidence;
  card.appendChild(proof);

  const meta = document.createElement("p");
  meta.className = "deal-meta";
  meta.textContent = deal.checked + "  \u00b7  Source: " + deal.source;
  card.appendChild(meta);

  const note = document.createElement("p");
  note.className = "deal-note";
  note.textContent = deal.note;
  card.appendChild(note);

  const link = document.createElement("a");
  link.className = "deal-link";
  link.href = deal.link;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View at " + deal.store + " \u2192";
  card.appendChild(link);

  return card;
}

function renderDealList(list) {
  const grid = document.getElementById("deal-grid");
  grid.textContent = "";
  list.forEach(function (deal) { grid.appendChild(cardFor(deal)); });
  const count = document.getElementById("deal-count");
  if (count) count.textContent = "Showing " + list.length + " of " + DEALS.length + " deals";
  const empty = document.getElementById("no-results");
  if (empty) empty.hidden = list.length !== 0;
}
