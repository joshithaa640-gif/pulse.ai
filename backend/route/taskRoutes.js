
import express from "express";

import {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} from "../controller/taskController.js";

const router = express.Router();

// Create Task
router.post("/", createTask);

// Get All Tasks
router.get("/", getTasks);

// Get Task By ID
router.get("/:id", getTaskById);

// Update Task
router.put("/:id", updateTask);

// Delete Task
router.delete("/:id", deleteTask);

export default router;
