import React, { useState } from 'react';
import { api } from '../utils/api';

function Task({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  // Task state management

  const handleDelete = async () => {
    try {
      await api.deleteTask(task._id);
      onDelete(task._id);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleEdit = async () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    try {
      const response = await api.updateTask(task._id, editedTask);
      onUpdate(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  return (
    <div
      className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start">
        {isEditing ? (
          <input
            type="text"
            value={editedTask.title}
            onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
            className="text-sm font-medium text-gray-900 border rounded p-1 w-full"
          />
        ) : (
          <h4 className="text-sm font-medium text-gray-900">{task.title}</h4>
        )}
        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="text-blue-600 hover:text-blue-900 text-sm"
          >
            {isEditing ? 'Save' : 'Edit'}
          </button>
          <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-900 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
      {isEditing ? (
        <div className="mt-2 space-y-2">
          <textarea
            value={editedTask.description || ''}
            onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
            placeholder="Add description..."
            className="w-full text-sm border rounded p-1"
            rows="2"
          />
          <input
            type="text"
            value={editedTask.assignee || ''}
            onChange={(e) => setEditedTask({ ...editedTask, assignee: e.target.value })}
            placeholder="Assignee"
            className="w-full text-sm border rounded p-1"
          />
          <input
            type="date"
            value={editedTask.dueDate ? new Date(editedTask.dueDate).toISOString().split('T')[0] : ''}
            onChange={(e) => setEditedTask({ ...editedTask, dueDate: e.target.value })}
            className="w-full text-sm border rounded p-1"
          />
        </div>
      ) : (
        <>
          {task.description && (
            <p className="mt-1 text-sm text-gray-600">{task.description}</p>
          )}
          {task.assignee && (
            <div className="mt-2 text-xs text-gray-500">
              Assignee: {task.assignee}
            </div>
          )}
          {task.dueDate && (
            <div className="mt-1 text-xs text-gray-500">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Task;