const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

router.get('/board/:boardId', taskController.getTasks);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.post('/move', taskController.moveTask);

module.exports = router;