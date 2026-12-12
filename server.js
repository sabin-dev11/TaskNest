
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Global middleware
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to TaskNest REST API!",
    description: "A collaborative task management API.",
    endpoints: {
      tasks: "/api/tasks"
    }
  });
});

// Task API routes
app.use("/api/tasks", taskRoutes);

// Handle unknown routes
app.use(notFound);

// Global error handler
app.use(errorHandler);

// Start server after successful database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`TaskNest server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start TaskNest:", error.message);
    process.exit(1);
  }
};

startServer();
