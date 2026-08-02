// Import required packages
require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Import routes
const authRoutes = require("./routes/auth.routes");

// Create Express application
const app = express();

// Define Port
const PORT = 5000;

/*
----------------------------------------
Middlewares
----------------------------------------
*/

// Allow frontend to communicate with backend
app.use(cors());

// Parse incoming JSON
app.use(express.json());

/*
----------------------------------------
Routes
----------------------------------------
*/

// Home Route
app.get("/", (req, res) => {
    res.send("Campus Placement Portal Backend Running...");
});

// Authentication Routes
app.use("/api/v1/auth", authRoutes);

/*
----------------------------------------
Start Server
----------------------------------------
*/

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});