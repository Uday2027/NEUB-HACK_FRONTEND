const express = require("express");
const router = express.Router();

// Simple root to verify the router is mounted
router.get("/", (req, res) => {
  res.json({ ok: true, info: "Route module root — use /health or /echo" });
});

// Small health endpoint for quick Postman checks
router.get("/health", (req, res) => {
  res.json({
    ok: true,
    route: "route",
    env: process.env.NODE_ENV || "development",
  });
});

// Echo endpoint — useful to test POST body payloads from Postman
router.post("/echo", (req, res) => {
  const payload = req.body || {};
  res.json({ success: true, received: payload, timestamp: Date.now() });
});

module.exports = router;
