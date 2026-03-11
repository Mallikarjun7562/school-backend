const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

// Middleware
app.use(express.json());
app.use(cors());

// Database connection
connectDB();


// Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


