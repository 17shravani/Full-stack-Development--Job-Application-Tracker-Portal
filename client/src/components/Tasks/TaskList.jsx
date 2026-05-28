import React from 'react';
import { CalendarRange, Trash2, CheckCircle2, Circle } from 'lucide-react';

const TaskList = ({ tasks, onToggleComplete, onDeleteTask }) => {
  // Generate and download client-side ICS calendar invite
  const handleDownloadICS = (task) => {
    const formattedDue = new Date(task.dueAt);
    
    // Construct simplified vCalendar payload
    const icsString = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `DTSTART:${formattedDue.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTEND:${new Date(formattedDue.getTime() + 60*60*1000).toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `SUMMARY:Job Tracker Alert: ${task.title}`,
      'DESCRIPTION:Prepare credentials and follow-up milestones.',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsString], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `task_${task._id || 'calendar'}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!tasks || tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-space-850/40 border border-dashed border-white/5">
        <p className="text-xs text-gray-500 font-sans">No checklist items registered for this application</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <div
          key={task._id}
          className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
            task.done
              ? 'bg-space-900/40 border-white/5 opacity-55'
              : 'bg-space-800 border-white/10 hover:border-white/20'
          }`}
        >
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onToggleComplete(task._id, !task.done)}
              className="text-gray-500 hover:text-neon-blue transition-colors shrink-0"
            >
              {task.done ? (
                <CheckCircle2 className="w-4 h-4 text-neon-green" />
              ) : (
                <Circle className="w-4 h-4" />
              )}
            </button>
            <div className="flex flex-col">
              <span className={`text-xs font-semibold text-white ${task.done ? 'line-through text-gray-500' : ''}`}>
                {task.title}
              </span>
              <span className="text-[9px] text-gray-500 font-sans">
                Due: {new Date(task.dueAt).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleDownloadICS(task)}
              title="Download Calendar Reminder"
              className="p-1 rounded-lg border border-white/5 text-gray-400 hover:text-neon-blue hover:bg-neon-blue/5 transition-all"
            >
              <CalendarRange className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDeleteTask(task._id)}
              title="Delete Milestone"
              className="p-1 rounded-lg border border-white/5 text-gray-400 hover:text-neon-pink hover:bg-neon-pink/5 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
