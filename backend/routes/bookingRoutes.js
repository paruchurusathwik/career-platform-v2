const express = require("express");
const Booking = require("../models/Booking");
const router = express.Router();

// Create booking
router.post("/", async (req, res) => {
  const booking = await Booking.create(req.body);
  res.json({ ok: true, booking });
});

// Get all for a user
router.get("/:userId", async (req, res) => {
  const list = await Booking.find({ userId: req.params.userId });
  res.json(list);
});

module.exports = router;
