

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const tripRoutes = require("./routes/trip");

const app = express();

app.use(cors());               // 👈 THIS FIXES YOUR ISSUE
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/tourist_db")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/trip", tripRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});