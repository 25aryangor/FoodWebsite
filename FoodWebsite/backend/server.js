const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000"
  ],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const authRoutes = require("./routes/auth");
const foodRoutes = require("./routes/foods");
const newsletterRoutes = require("./routes/newsletter");
const ordersRoutes = require("./routes/orders");

// Debugging
console.log("----------------------------");
console.log("AUTH:", typeof authRoutes);
console.log("FOODS:", typeof foodRoutes);
console.log("NEWSLETTER:", typeof newsletterRoutes);
console.log("Order:",typeof ordersRoutes);

// Register routes
app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use("/api/orders",ordersRoutes)
app.get("/", (req, res) => {
  res.json({ message: "Fresh Bites API is running!" });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});