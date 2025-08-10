import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import exerciseRoutes from "./routes/exerciseRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";
import responseRoutes from "./routes/responseRoutes.js";
import protectedRoutes from "./routes/protectedRoutes.js";



dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Dev-only relaxed CORS setup — allow any origin
app.use(cors({
  origin: true,
  credentials: true,
}));

// ✅ Logging middleware
app.use((req, res, next) => {
  console.log(`🌐 ${req.method} ${req.url}`);
  next();
});

// ✅ Body parser
app.use(express.json());

// ✅ API Routes
app.use("/auth", authRoutes);
app.use("/api/auth", authRoutes);
app.use("/stats", statsRoutes);
app.use("/submissions", submissionRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/responses", responseRoutes);
app.use("/protected", protectedRoutes);
app.use("/api/exercises", exerciseRoutes); 


// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI);

const db = mongoose.connection;
db.on("error", (err) => {
  console.error("❌ MongoDB connection error:", err);
});
db.once("open", () => {
  console.log("✅ MongoDB connection established");
  console.log(`🗄️ Using database: ${mongoose.connection.name}`);
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
