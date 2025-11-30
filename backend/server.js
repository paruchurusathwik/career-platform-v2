// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// register routes
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/chat", chatRoutes);

// connect MongoDB + start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(" MongoDB Connected Successfully");
    app.listen(process.env.PORT, () =>
      console.log(" Backend running on port " + process.env.PORT)
    );
  })
  .catch((err) => console.log(" MongoDB Connection Error:", err));
