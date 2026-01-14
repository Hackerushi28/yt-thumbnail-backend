import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import boardRoutes from "./routes/board.js";
import activityRoutes from "./routes/activity.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("Mongo Error:", err));

/* 👇 THIS LINE IS CRITICAL */
app.use("/api/boards", boardRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
