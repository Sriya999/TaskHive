const Board = require('../models/Board');
const mongoose = require('mongoose');

// Get all boards
exports.getBoards = async (req, res) => {
  try {
    const boards = await Board.find().sort({ createdAt: -1 });
    res.json(boards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single board
exports.getBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }
    res.json(board);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new board
exports.createBoard = async (req, res) => {
  try {
    const board = new Board({
      title: req.body.title,
      columns: [
        { _id: new mongoose.Types.ObjectId().toString(), title: 'To Do', order: 0 },
        { _id: new mongoose.Types.ObjectId().toString(), title: 'In Progress', order: 1 },
        { _id: new mongoose.Types.ObjectId().toString(), title: 'Done', order: 2 }
      ]
    });
    const newBoard = await board.save();
    res.status(201).json(newBoard);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a board
exports.updateBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }
    
    if (req.body.title) board.title = req.body.title;
    if (req.body.columns) board.columns = req.body.columns;
    
    const updatedBoard = await board.save();
    res.json(updatedBoard);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a board
exports.deleteBoard = async (req, res) => {
  const { id } = req.params;
  console.log('Attempting to delete board with ID:', id);

  try {
    // Validate ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.log('Invalid board ID format');
      return res.status(400).json({ 
        success: false,
        message: 'Invalid board ID format'
      });
    }

    // Delete the board directly
    const result = await Board.findByIdAndDelete(id);
    
    if (!result) {
      console.log('Board not found for deletion');
      return res.status(404).json({ 
        success: false,
        message: 'Board not found'
      });
    }

    console.log('Board successfully deleted:', result);
    res.status(200).json({
      success: true,
      message: 'Board deleted successfully',
      boardId: id
    });

  } catch (error) {
    console.error('Error during board deletion:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting board'
    });
  }
};