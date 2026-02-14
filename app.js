import express from "express";
import cors from "cors";
import authRoute from "./routes/authRoute.js";
import bookRoute from "./routes/bookRoute.js"; // ✅ เพิ่มบรรทัดนี้

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoute);
app.use("/api/books", bookRoute); // ✅ เพิ่มบรรทัดนี้

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
