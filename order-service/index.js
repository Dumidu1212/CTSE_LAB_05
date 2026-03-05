const express = require("express");

const app = express();
app.use(express.json());

let idCounter = 0;
const orders = [];

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.post("/orders", (req, res) => {
  const { item, quantity, customerId } = req.body ?? {};

  if (!item || typeof item !== "string") {
    return res.status(400).json({ message: "Invalid body. 'item' must be a string" });
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return res.status(400).json({ message: "Invalid body. 'quantity' must be a positive integer" });
  }
  if (!customerId || typeof customerId !== "string") {
    return res.status(400).json({ message: "Invalid body. 'customerId' must be a string" });
  }

  const order = {
    id: ++idCounter,
    item,
    quantity,
    customerId,
    status: "PENDING",
  };

  orders.push(order);
  return res.status(201).json(order);
});

app.get("/orders/:id", (req, res) => {
  const id = Number(req.params.id);
  const found = orders.find((o) => o.id === id);
  if (!found) return res.status(404).json({ message: "Order not found" });
  res.json(found);
});

const PORT = Number(process.env.PORT ?? 8082);
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Order Service running on port ${PORT}`);
});