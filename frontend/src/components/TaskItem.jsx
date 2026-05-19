import React from 'react';
import { Trash2 } from 'lucide-react';

const TaskItem = ({ task, toggleComplete, deleteTask }) => {
  let bgClass = "bg-base-100";
  let borderClass = "border-transparent";
  let textClass = "text-base-content";
  let checkboxClass = "checkbox-primary";
  
  if (task.priority === 'High') {
    bgClass = "bg-high-light";
    borderClass = "border-high";
    textClass = "text-high";
    checkboxClass = "checkbox-error";
  } else if (task.priority === 'Medium') {
    bgClass = "bg-medium-light";
    borderClass = "border-medium";
    textClass = "text-medium";
    checkboxClass = "checkbox-warning";
  } else if (task.priority === 'Low') {
    bgClass = "bg-low-light";
    borderClass = "border-low";
    textClass = "text-low";
    checkboxClass = "checkbox-success";
  }

  return (
    <div className={`flex items-center justify-between p-4 rounded-xl border-l-4 shadow-sm transition-transform hover:-translate-y-0.5 ${bgClass} ${borderClass}`}>
      <div className="flex items-center gap-4 flex-1">
        <input 
          type="checkbox" 
          className={`checkbox ${checkboxClass}`}
          checked={task.completed}
          onChange={() => toggleComplete(task._id, !task.completed)}
        />
        <div className="flex flex-col">
          <span className={`text-lg font-medium ${task.completed ? 'line-through text-base-content/50' : 'text-base-content'}`}>
            {task.title}
          </span>
          <span className={`text-xs font-bold uppercase mt-1 ${textClass}`}>
            {task.priority === 'High' && 'High (Emergency C-section)'}
            {task.priority === 'Medium' && 'Medium (Active Labor)'}
            {task.priority === 'Low' && 'Low (Routine Antenatal)'}
          </span>
        </div>
      </div>
      
      <div>
        <button 
          onClick={() => deleteTask(task._id)}
          className="btn btn-ghost btn-circle text-error hover:bg-error/20"
          title="Delete task"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
