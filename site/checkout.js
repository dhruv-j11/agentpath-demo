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

const total = items.reduce((sum, item) => sum + item.price, 0);
document.getElementById("total").textContent = money(total);

document.getElementById("place").addEventListener("click", () => {
  document.getElementById("status").textContent = "Order confirmed";
});
