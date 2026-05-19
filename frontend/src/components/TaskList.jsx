import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, toggleComplete, deleteTask, filter }) => {
  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.priority === filter;
  });

  if (filteredTasks.length === 0) {
    return (
      <div className="bg-base-100 p-12 rounded-2xl border-2 border-dashed border-base-300 text-center text-base-content/50">
        <p>No cases found for the selected criteria.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {filteredTasks.map(task => (
        <TaskItem 
          key={task._id} 
          task={task} 
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
};

export default TaskList;
