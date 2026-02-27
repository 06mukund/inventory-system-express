const express = require("express");
const router = express.Router();
const db = require("../db");

// Place order
router.post("/", async (req, res) => {
    const { product_id, quantity } = req.body;

    const [rows] = await db.execute(
        "SELECT price, stock FROM products WHERE product_id=?",
        [product_id]
    );

    if (rows.length === 0) return res.status(404).json({ error: "Product not found" });

    const { price, stock } = rows[0];

    if (quantity > stock) return res.status(400).json({ error: "Not enough stock" });

    const total_price = price * quantity;

    await db.execute(
        "INSERT INTO orders (product_id, quantity, total_price, status) VALUES (?, ?, ?, 'PLACED')",
        [product_id, quantity, total_price]
    );

    await db.execute(
        "UPDATE products SET stock = stock - ? WHERE product_id = ?",
        [quantity, product_id]
    );

    res.json({ message: "Order placed" });
});

// Cancel order
router.put("/:id/cancel", async (req, res) => {
    const [order] = await db.execute(
        "SELECT product_id, quantity FROM orders WHERE order_id=?",
        [req.params.id]
    );

    const { product_id, quantity } = order[0];

    await db.execute("UPDATE orders SET status='CANCELLED' WHERE order_id=?", [req.params.id]);

    await db.execute(
        "UPDATE products SET stock = stock + ? WHERE product_id=?",
        [quantity, product_id]
    );

    res.json({ message: "Order cancelled" });
});

module.exports = router;