require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const TARGET_URL = process.env.TARGET_URL;

// Proxy POST request to Odoo JSON-RPC API
app.post("/api/consumer", async (req, res) => {
  try {
    const response = await axios.post(TARGET_URL, req.body, {
      headers: { "Content-Type": "application/json" },
    });

    res.json(response.data);
  } catch (error) {
    console.error("Proxy Error:", error.message);
    res.status(500).json({ error: "Proxy failed", details: error.message });
  }
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Proxy server running on port ${process.env.PORT}`);
});
