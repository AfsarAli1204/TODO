// src/controllers/taskController.js
const Task = require('../models/Task');

// Get all tasks and render the page
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.getAll();
    res.render('index', { tasks: tasks }); // Pass tasks to the EJS template
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Create a new task

exports.createTask = async (req, res) => {
  try {
    // Get both description AND dueDate from the request body
    const { description, dueDate } = req.body;
    if (!description) {
      return res.redirect('/');
    }
    // Pass both values to the model's create function
    await Task.create(description, dueDate || null); // Send null if dueDate is empty
    res.redirect('/');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Update a task's completion status
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    await Task.toggleComplete(id);
    res.redirect('/');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Delete a task
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await Task.delete(id);
    res.redirect('/');
  } catch (error) {
    res.status(500).send(error.message);
  }
};