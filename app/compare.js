// Same product, compared across stores.
// Each group lists every store that carries the product, cheapest first,
// so a shopper can see at a glance where to buy it.
const COMPARE = [
  { product: "Apple AirPods Pro 3", rows: [
    ["Amazon", 149.00], ["Walmart", 149.00], ["Best Buy", 149.99] ] },
  { product: "Apple MacBook Air 13-inch (M5)", rows: [
    ["Amazon", 989.00], ["Best Buy", 999.00] ] },
  { product: "Dyson V9 Motorbar", rows: [
    ["Target", 269.99], ["Walmart", 270.00] ] },
  { product: "Beats Studio Pro", rows: [
    ["Walmart", 99.00], ["Target", 139.99] ] },
  { product: "Apple AirTag 2 (1-pack)", rows: [
    ["Best Buy", 18.00], ["Walmart", 18.00], ["Amazon", 23.00] ] },
  { product: "Apple Watch SE 3 (40mm)", rows: [
    ["Amazon", 179.00], ["Walmart", 179.00], ["Best Buy", 199.00] ] }
];

function renderCompare() {
  const body = document.getElementById("compare-body");
  if (!body) return;
  COMPARE.forEach(function (group) {
    const sorted = group.rows.slice().sort(function (a, b) { return a[1] - b[1]; });
    sorted.forEach(function (row, index) {
      const tr = document.createElement("tr");
      if (index === 0) {
        const nameCell = document.createElement("td");
        nameCell.rowSpan = sorted.length;
        nameCell.className = "compare-product";
        nameCell.textContent = group.product;
        tr.appendChild(nameCell);
      }
      const storeCell = document.createElement("td");
      storeCell.textContent = row[0];
      tr.appendChild(storeCell);
      const priceCell = document.createElement("td");
      priceCell.className = "compare-price";
      priceCell.textContent = money(row[1]);
      tr.appendChild(priceCell);
      const tagCell = document.createElement("td");
      // A tie at the lowest price is a tie: every store at that price wins.
      if (row[1] === sorted[0][1]) {
        tagCell.textContent = "Cheapest";
        tagCell.className = "cheapest-tag";
      } else {
        tagCell.textContent = "+" + money(Math.round((row[1] - sorted[0][1]) * 100) / 100) + " more";
        tagCell.className = "compare-diff";
      }
      tr.appendChild(tagCell);
      body.appendChild(tr);
    });
  });
}
