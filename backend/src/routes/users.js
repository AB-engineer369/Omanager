const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", async (req, res) => {

    const result = await db.query(
        "SELECT * FROM users"
    );

    res.json(result.rows);
});

module.exports = router;