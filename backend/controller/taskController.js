
import Task from "../model/Task.js";

// Create Task
export const createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Task created successfully",
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Get All Tasks
export const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find().populate("user", "name email");

        res.status(200).json({
            success: true,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// Get Task By ID
export const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
                success: false
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Update Task
export const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
                success: false
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Delete Task
export const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
                success: false
            });
        }

        res.status(200).json({
            message: "Task deleted successfully",
            success: true
        });
    } catch (error) {
        next(error);
    }
};
