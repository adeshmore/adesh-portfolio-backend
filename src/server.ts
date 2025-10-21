import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { PORT, MONGO_URI } from "./config/config";

import authRoutes from "./routes/auth";
import projectRoutes from "./routes/projects";
import contactRoutes from "./routes/contact";

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);

// Test endpoint
app.get("/", (req, res) => res.send("Backend API is running..."));

// Connect DB & start server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error(err));
