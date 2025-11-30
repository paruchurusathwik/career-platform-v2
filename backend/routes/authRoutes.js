const express = require("express");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return res.json({ ok: false, msg: "Email already registered" });

  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hash,
    role
  });

  res.json({ ok: true, user });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ ok: false, msg: "No account found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json({ ok: false, msg: "Wrong password" });

  res.json({ ok: true, user });
});

module.exports = router;
