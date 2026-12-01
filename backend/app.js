
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";

import taskRoutes from "./route/taskRoutes.js";
import userRoutes from "./route/userRoutes.js";

const app = express();

// Read JSON data from request body
app.use(express.json());

// Add security headers
app.use(helmet());

// Welcome API route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Questify Backend!",
        success: true
    });
});

// Task Routes
app.use("/api/tasks", taskRoutes);

// User Routes
app.use("/api/users", userRoutes);

// Global Error Middleware
app.use(errorHandler);

export default app;
