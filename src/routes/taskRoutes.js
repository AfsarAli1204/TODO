// src/routes/taskRoutes.js
const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// READ: Get all tasks and render the main page
router.get('/', taskController.getAllTasks);

// CREATE: Add a new task
router.post('/add', taskController.createTask);

// UPDATE: Toggle task completion status
router.post('/update/:id', taskController.updateTask);

// DELETE: Remove a task
router.post('/delete/:id', taskController.deleteTask);

module.exports = router;