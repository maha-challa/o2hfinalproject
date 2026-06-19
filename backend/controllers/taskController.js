const { Op } = require('sequelize');
const Task = require('../models/task');

// @desc    Get all tasks for logged-in user
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    const {
      status,
      search,
      sortBy = 'created_at',
      sortOrder = 'DESC',
      page = 1,
      limit = 6
    } = req.query;

    const whereClause = { userId: req.user.id };

    // Filter by status
    if (status && status !== 'All') {
      whereClause.status = status;
    }

    // Search by title or description
    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    // Pagination calculations
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 6;
    const offset = (pageNum - 1) * limitNum;

    // Mapping sortBy parameter to database field
    let orderField = 'createdAt';
    if (sortBy === 'title') {
      orderField = 'title';
    } else if (sortBy === 'status') {
      orderField = 'status';
    } else if (sortBy === 'created_at') {
      orderField = 'createdAt';
    }

    // Query tasks
    const { count, rows } = await Task.findAndCountAll({
      where: whereClause,
      order: [[orderField, sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC']],
      limit: limitNum,
      offset: offset
    });

    res.json({
      tasks: rows,
      totalTasks: count,
      totalPages: Math.ceil(count / limitNum),
      currentPage: pageNum
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Server error retrieving tasks' });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  const { title, description, status } = req.body;

  try {
    const task = await Task.create({
      title,
      description,
      status: status || 'Pending',
      userId: req.user.id
    });

    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error);
    if (error.name === 'SequelizeValidationError') {
      const messages = error.errors.map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server error creating task' });
  }
};

// @desc    Update task (status or all details)
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  try {
    const task = await Task.findOne({ where: { id, userId: req.user.id } });

    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized' });
    }

    // Update fields if provided
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;

    await task.save();
    res.json(task);
  } catch (error) {
    console.error('Update task error:', error);
    if (error.name === 'SequelizeValidationError') {
      const messages = error.errors.map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server error updating task' });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const task = await Task.findOne({ where: { id, userId: req.user.id } });

    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized' });
    }

    await task.destroy();
    res.json({ message: 'Task deleted successfully', id });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Server error deleting task' });
  }
};

// @desc    Get dashboard statistics for tasks
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch counts grouped by status
    const total = await Task.count({ where: { userId } });
    const pending = await Task.count({ where: { userId, status: 'Pending' } });
    const inProgress = await Task.count({ where: { userId, status: 'In Progress' } });
    const completed = await Task.count({ where: { userId, status: 'Completed' } });

    res.json({
      total,
      pending,
      inProgress,
      completed
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error retrieving statistics' });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats
};
