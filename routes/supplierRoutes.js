const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", async (req, res) => {
    const { name, contact } = req.body;
    await db.execute("INSERT INTO suppliers (name, contact) VALUES (?, ?)", [name, contact]);
    res.json({ message: "Supplier added" });
});

router.get("/", async (req, res) => {
    const [rows] = await db.execute("SELECT * FROM suppliers");
    res.json(rows);
});

module.exports = router;