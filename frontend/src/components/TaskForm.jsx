import React, { useState } from 'react';
import toast from 'react-hot-toast';

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title) {
      toast.error('Please enter a patient case description');
      return;
    }
    
    addTask({ title, priority });
    toast.success('Case added successfully');
    
    setTitle('');
    setPriority('Medium');
  };

  return (
    <div className="bg-base-100 rounded-2xl p-6 shadow-sm mb-8 border border-base-200">
      <h2 className="text-lg font-semibold mb-4">Add New Case</h2>
      <form onSubmit={onSubmit} className="flex flex-col md:flex-row gap-4 items-end">
        
        <div className="flex-1 w-full">
          <label className="label">
            <span className="label-text">Patient / Case Description</span>
          </label>
          <input 
            type="text" 
            placeholder="e.g., Jane Doe - Room 302" 
            className="input input-bordered w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        
        <div className="flex-1 w-full md:max-w-xs">
          <label className="label">
            <span className="label-text">Triage Priority</span>
          </label>
          <select 
            className="select select-bordered w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="High">High (Emergency C-section)</option>
            <option value="Medium">Medium (Active Labor)</option>
            <option value="Low">Low (Routine Antenatal)</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-full md:w-auto px-8">
          Add Case
        </button>

      </form>
    </div>
  );
};

export default TaskForm;
