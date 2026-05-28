const Task = require('../models/Task');

// @desc    Get all tasks for a user
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate({
        path: 'applicationId',
        match: { userId: req.user.id },
      })
      .sort({ dueAt: 1 });

    // Filter out tasks where applicationId is null (not owned by user)
    const userTasks = tasks.filter((task) => task.applicationId !== null);

    res.json({ success: true, count: userTasks.length, data: userTasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get tasks for a specific application
// @route   GET /api/tasks/application/:applicationId
// @access  Private
const getTasksByApplication = async (req, res) => {
  try {
    const tasks = await Task.find({ applicationId: req.params.applicationId })
      .sort({ dueAt: 1 });

    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  try {
    const { applicationId, title, dueAt } = req.body;

    const task = await Task.create({
      applicationId,
      title,
      dueAt,
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update task
// @route   PATCH /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await task.deleteOne();

    res.json({ success: true, message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasks,
  getTasksByApplication,
  createTask,
  updateTask,
  deleteTask,
};
