const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Muku@0606",
    database: "inventory_system",
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;