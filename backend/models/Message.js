const mongoose = require("mongoose");

const msgSchema = new mongoose.Schema({
  userId: String,
  text: String,
  from: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Message", msgSchema);
