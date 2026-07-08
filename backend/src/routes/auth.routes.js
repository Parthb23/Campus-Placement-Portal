const express = require("express");

// Create Router
const router = express.Router();

/*
----------------------------------------
Authentication Routes
----------------------------------------
*/

// Login Route
router.get("/login", (req, res) => {
    res.send("Login Route");
});

// Register Route
router.get("/register", (req, res) => {
    res.send("Register Route");
});

module.exports = router;    