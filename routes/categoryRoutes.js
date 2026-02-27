const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", async (req, res) => {
    const { name } = req.body;
    await db.execute("INSERT INTO categories (name) VALUES (?)", [name]);
    res.json({ message: "Category added" });
});

router.get("/", async (req, res) => {
    const [rows] = await db.execute("SELECT * FROM categories");
    res.json(rows);
});

module.exports = router;