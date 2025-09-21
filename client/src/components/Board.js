import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import Column from './Column';
import { api } from '../utils/api';

function Board() {
  const { id } = useParams();
  const [board, setBoard] = useState(null);
  const [tasks, setTasks] = useState([]);

  const fetchBoardAndTasks = useCallback(async () => {
    try {
      const [boardResponse, tasksResponse] = await Promise.all([
        api.getBoard(id),
        api.getTasks(id)
      ]);
      setBoard(boardResponse.data);
      setTasks(tasksResponse.data);
    } catch (error) {
      console.error('Error fetching board data:', error);
    }
  }, [id]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    fetchBoardAndTasks();
  }, [fetchBoardAndTasks]);

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    
    if (!over || active.id === over.id) {
      return;
    }

    const activeTask = tasks.find(task => task._id === active.id);
    const overTask = tasks.find(task => task._id === over.id);
    
    if (activeTask && overTask) {
      try {
        await api.moveTask({
          taskId: activeTask._id,
          destinationColumnId: overTask.columnId,
          newOrder: overTask.order
        });
        
        setTasks(prevTasks => {
          const oldIndex = prevTasks.findIndex(task => task._id === active.id);
          const newIndex = prevTasks.findIndex(task => task._id === over.id);
          return arrayMove(prevTasks, oldIndex, newIndex);
        });
      } catch (error) {
        console.error('Error moving task:', error);
      }
    }
  };

  if (!board) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-full">
      <h1 className="text-2xl font-bold mb-6">{board.title}</h1>
      <div className="flex gap-4 overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          {board.columns.map((column) => (
            <Column
              key={column._id}
              column={column}
              boardId={id}
              tasks={tasks.filter(task => task.columnId === column._id)}
              onTaskCreate={(task) => setTasks([...tasks, task])}
              onTaskUpdate={(updatedTask) => {
                setTasks(tasks.map(task => 
                  task._id === updatedTask._id ? updatedTask : task
                ));
              }}
              onTaskDelete={(taskId) => {
                setTasks(tasks.filter(task => task._id !== taskId));
              }}
            />
          ))}
        </DndContext>
      </div>
    </div>
  );
}

export default Board;