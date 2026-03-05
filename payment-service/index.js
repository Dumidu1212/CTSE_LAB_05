const express = require("express");

const app = express();
app.use(express.json());

let idCounter = 0;
const payments = [];

app.get("/payments", (req, res) => {
  res.json(payments);
});

app.post("/payments/process", (req, res) => {
  const { orderId, amount, method } = req.body ?? {};

  if (!Number.isInteger(orderId) || orderId <= 0) {
    return res.status(400).json({ message: "Invalid body. 'orderId' must be a positive integer" });
  }
  if (typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({ message: "Invalid body. 'amount' must be a positive number" });
  }
  if (!method || typeof method !== "string") {
    return res.status(400).json({ message: "Invalid body. 'method' must be a string" });
  }

  const payment = {
    id: ++idCounter,
    orderId,
    amount,
    method,
    status: "SUCCESS"
  };

  payments.push(payment);
  return res.status(201).json(payment);
});

app.get("/payments/:id", (req, res) => {
  const id = Number(req.params.id);
  const found = payments.find((p) => p.id === id);
  if (!found) return res.status(404).json({ message: "Payment not found" });
  res.json(found);
});

const PORT = Number(process.env.PORT ?? 8083);
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Payment Service running on port ${PORT}`);
});