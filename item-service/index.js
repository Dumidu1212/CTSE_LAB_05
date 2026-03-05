const express = require("express");

const app = express();
app.use(express.json());

let idCounter = 3;
const items = [
  { id: 1, name: "Book" },
  { id: 2, name: "Laptop" },
  { id: 3, name: "Phone" },
];

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const name = req.body?.name;
  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "Invalid body. Expected { name: string }" });
  }

  const item = { id: ++idCounter, name };
  items.push(item);
  return res.status(201).json(item);
});

app.get("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const found = items.find((x) => x.id === id);
  if (!found) return res.status(404).json({ message: "Item not found" });
  res.json(found);
});

const PORT = Number(process.env.PORT ?? 8081);
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Item Service running on port ${PORT}`);
});