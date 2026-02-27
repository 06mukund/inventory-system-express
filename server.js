const express = require("express");
const app = express();

app.use(express.json());

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/suppliers", supplierRoutes);
app.use("/categories", categoryRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});