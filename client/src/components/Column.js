import React from 'react';
import Task from './Task';
import { api } from '../utils/api';

function Column({ column, boardId, tasks, onTaskCreate, onTaskUpdate, onTaskDelete }) {
  const [newTaskTitle, setNewTaskTitle] = React.useState('');

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    try {
      const response = await api.createTask({
        title: newTaskTitle.trim(),
        description: '',
        boardId: boardId, // This is now passed correctly from Board component
        columnId: column._id,
        order: tasks ? tasks.length : 0,
        dueDate: null,
        assignee: ''
      });
      
      if (response.data) {
        onTaskCreate(response.data);
        setNewTaskTitle('');
      } else {
        console.error('No data received from server');
      }
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Failed to create task. Please try again.');
    }
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg min-w-[300px] shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{column.title}</h3>
      
      <form onSubmit={handleCreateTask} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Add new task"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <button
            type="submit"
            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add
          </button>
        </div>
      </form>

      <div className="space-y-2">
        {tasks.map((task) => (
          <Task
            key={task._id}
            task={task}
            onUpdate={onTaskUpdate}
            onDelete={onTaskDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default Column;