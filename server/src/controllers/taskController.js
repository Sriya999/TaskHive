const Task = require('../models/Task');

// Get all tasks for a board
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ boardId: req.params.boardId }).sort({ order: 1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new task
exports.createTask = async (req, res) => {
  try {
    // Validate required fields
    if (!req.body.title || !req.body.boardId || !req.body.columnId) {
      return res.status(400).json({ 
        message: 'Required fields missing',
        required: ['title', 'boardId', 'columnId'],
        received: req.body 
      });
    }

    const task = new Task({
      title: req.body.title,
      description: req.body.description || '',
      assignee: req.body.assignee || '',
      dueDate: req.body.dueDate || null,
      boardId: req.body.boardId,
      columnId: req.body.columnId,
      order: typeof req.body.order === 'number' ? req.body.order : 0
    });

    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (error) {
    console.error('Task creation error:', error);
    res.status(400).json({ 
      message: error.message,
      details: error.errors 
    });
  }
};

// Update a task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    Object.assign(task, req.body);
    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    await task.remove();
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Move task between columns
exports.moveTask = async (req, res) => {
  try {
    const { taskId, destinationColumnId, newOrder } = req.body;
    const task = await Task.findById(taskId);
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task.columnId = destinationColumnId;
    task.order = newOrder;
    
    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};