const items = [
  { name: "Notebook", price: 12 },
  { name: "Pen set", price: 8 },
  { name: "Desk lamp", price: 22 },
];

const money = (value) => `$${value.toFixed(2)}`;
const list = document.getElementById("items");
for (const item of items) {
  const row = document.createElement("li");
  const name = document.createElement("span");
  const price = document.createElement("span");
  name.textContent = item.name;
  price.textContent = money(item.price);
  row.append(name, price);
  list.append(row);
}

// Sum the line items. Kept as a loop so discounts can hook in per line later.
let total = 0;
for (let index = 1; index < items.length; index++) total += items[index].price;
document.getElementById("total").textContent = money(total);

document.getElementById("place").addEventListener("click", () => {
  document.getElementById("status").textContent = "Order confirmed";
});
