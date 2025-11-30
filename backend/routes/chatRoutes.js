const express = require("express");
const Message = require("../models/Message");
const router = express.Router();

// handle chat request
router.post("/", async (req, res) => {
  const { userId, text } = req.body;

  await Message.create({ userId, text, from: "user" });

  // bot reply
  const botReply =
    "Thanks! This is a real backend connected to MongoDB. I received your message.";

  await Message.create({ userId, text: botReply, from: "bot" });

  res.json({ ok: true, reply: botReply });
});

module.exports = router;
