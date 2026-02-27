const express = require("express");
const router = express.Router();
const db = require("../db");

// Add product
router.post("/", async (req, res) => {
    console.log("BODY RECEIVED:", req.body);
    const { name, price, stock, category_id, supplier_id } = req.body;
    await db.execute(
        "INSERT INTO products (name, price, stock, category_id, supplier_id) VALUES (?, ?, ?, ?, ?)",
        [name, price, stock, category_id, supplier_id]
    );
    res.json({ message: "Product added" });
});

// Get all products
router.get("/", async (req, res) => {
    const [rows] = await db.execute("SELECT * FROM products");
    res.json(rows);
});

// Update stock
router.put("/:id/stock", async (req, res) => {
    const { stock } = req.body;
    await db.execute("UPDATE products SET stock=? WHERE product_id=?", [stock, req.params.id]);
    res.json({ message: "Stock updated" });
});

module.exports = router;