const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
const profileRoutes = require("./routes/profileRoutes");
const path = require("path");

dotenv.config();
connectDB();

const app = express();

// ✅ CORS CONFIG (IMPORTANT)
app.use(
  cors({
    origin: [
      "http://localhost:5173", // Vite frontend
      "https://restaurant-app-phi-amber.vercel.app", // if CRA frontend
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// ✅ ROUTES
app.use("/api/auth", userRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/profile", profileRoutes);

app.get("/", (req, res) => {
  res.send("Restaurant API Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server running on port ${PORT}`)
);
