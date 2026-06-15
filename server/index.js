const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: "iPhone 15", price: 60000 },
  { id: 2, name: "Samsung S24", price: 55000 },
  { id: 3, name: "OnePlus 13", price: 50000 }
];

let orders = [];

// Get Products
app.get("/products", (req, res) => {
  res.json(products);
});

// Create Order
app.post("/orders", (req, res) => {
  orders.push(req.body);

  res.json({
    message: "Order Placed Successfully"
  });
});

// View Orders
app.get("/orders", (req, res) => {
  res.json(orders);
});

app.listen(5000, () => {
  console.log("E-Commerce Server Running");
});