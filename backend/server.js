const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Test route
app.get("/api/test", (req, res) => {
    res.json({
        message: "CodeOracle backend is running"
    });
});

app.listen(PORT, () => {
    console.log(`CodeOracle running at http://localhost:${PORT}`);
});