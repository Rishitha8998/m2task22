const express = require("express");
const app = express();
app.use(express.json());


let users = ["rishitha", "saritha", "maha"];
let cart = [];


app.get("/ping", (req, res) => {
  res.json({ response: "pong" });
});

app.get("/welcome/:name", (req, res) => {
  const { name } = req.params;
  res.send(`Welcome, ${name}!`);
});


app.post("/double", (req, res) => {
  const { number } = req.body;
  if (typeof number !== "number") {
    return res.status(400).json({ error: "Please provide a valid number." });
  }
  res.json({ result: number * 2 });
});


app.get("/sqrt/:num", (req, res) => {
  const num = parseFloat(req.params.num);
  if (isNaN(num) || num < 0) {
    return res.status(400).json({ error: "Please provide a valid positive number." });
  }
  res.json({ sqrt: Math.sqrt(num) });
});


app.get("/users/capitalized", (req, res) => {
  const capitalizedUsers = users.map(u => u.toUpperCase());
  res.json({ users: capitalizedUsers });
});


app.post("/cart", (req, res) => {
  const { id, product, price } = req.body;
  if (!id || !product || typeof price !== "number") {
    return res.status(400).json({ error: "Provide id, product, and price." });
  }
  cart.push({ id, product, price });
  res.json({ message: "Item added to cart", cart });
});


app.get("/cart", (req, res) => {
  res.json({ cart });
});

app.get("/cart/total", (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  res.json({ total });
});

app.put("/cart/:id", (req, res) => {
  const { id } = req.params;
  const { product, price } = req.body;
  const item = cart.find(i => i.id == id);
  if (!item) return res.status(404).json({ error: "Item not found." });

  if (product) item.product = product;
  if (typeof price === "number") item.price = price;

  res.json({ message: "Item updated", item });
});


app.delete("/cart/:id", (req, res) => {
  const { id } = req.params;
  const index = cart.findIndex(i => i.id == id);
  if (index === -1) return res.status(404).json({ error: "Item not found." });

  const removed = cart.splice(index, 1);
  res.json({ message: "Item deleted", removed });
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
