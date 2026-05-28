import React, { useState } from 'react';
import { Plus, Calendar, Type } from 'lucide-react';

const TaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [dueAt, setDueAt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !dueAt) return;

    onAddTask({ title, dueAt });
    setTitle('');
    setDueAt('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-end sm:items-center gap-3 p-4 rounded-2xl bg-space-800 border border-white/5">
      <div className="flex-1 w-full space-y-1">
        <label className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">MILESTONE DETAILS</label>
        <div className="relative">
          <Type className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Prepare system design notes"
            className="w-full bg-space-900 border border-white/10 rounded-lg py-1.5 pl-9 pr-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40"
          />
        </div>
      </div>

      <div className="w-full sm:w-44 space-y-1">
        <label className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">TARGET TIMELINE</label>
        <div className="relative">
          <Calendar className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
          <input
            type="datetime-local"
            required
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
            className="w-full bg-space-900 border border-white/10 rounded-lg py-1.5 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-neon-blue/40"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-4 py-2 rounded-lg bg-neon-blue text-space-900 font-semibold text-xs flex items-center justify-center space-x-1 hover:shadow-neon-blue transition-all"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Integrate</span>
      </button>
    </form>
  );
};

export default TaskForm;
