import React from 'react';
import ApplicationCard from './ApplicationCard';
import { Sparkles } from 'lucide-react';

const ApplicationList = ({ applications, onSelect, onDelete, onNewClick }) => {
  if (!applications || applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 rounded-3xl border border-dashed border-white/5 bg-space-950/20 text-center">
        <div className="p-4 bg-space-800 rounded-3xl border border-white/10 text-gray-500 mb-4 animate-pulse">
          <Sparkles className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-white mb-1">No applications registered</h3>
        <p className="text-xs text-gray-500 max-w-xs leading-relaxed font-sans mb-4">
          Establish your target metrics by integrating your first active job application node.
        </p>
        <button
          onClick={onNewClick}
          className="px-4 py-2 rounded-xl text-xs font-semibold text-space-900 bg-gradient-to-r from-neon-blue to-neon-green hover:shadow-neon-blue transition-all"
        >
          Initialize Integration
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {applications.map((app) => (
        <ApplicationCard
          key={app._id}
          app={app}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ApplicationList;
