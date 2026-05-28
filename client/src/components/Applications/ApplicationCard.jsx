import React from 'react';
import { Eye, MapPin, DollarSign, Calendar, Globe, Trash2 } from 'lucide-react';

const ApplicationCard = ({ app, onSelect, onDelete }) => {
  const getStageColor = (stage) => {
    switch (stage) {
      case 'SAVED': return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
      case 'APPLIED': return 'text-neon-blue bg-neon-blue/10 border-neon-blue/20';
      case 'OA': return 'text-neon-purple bg-neon-purple/10 border-neon-purple/20';
      case 'SCREEN': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'TECH': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'HM': return 'text-pink-400 bg-pink-400/10 border-pink-400/20';
      case 'OFFER': return 'text-neon-green bg-neon-green/10 border-neon-green/20';
      case 'REJECT': return 'text-neon-pink bg-neon-pink/10 border-neon-pink/20';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="p-5 rounded-3xl glass-panel border border-white/5 hover:border-white/10 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="space-y-2 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-bold text-white tracking-tight">{app.roleTitle}</h3>
          <span className="text-[10px] text-gray-500 font-sans">at</span>
          <span className="text-xs font-semibold text-neon-blue">{app.companyName || app.companyId?.name}</span>
          <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider ${getStageColor(app.stage)}`}>
            {app.stage}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] text-gray-500 font-sans">
          <span className="flex items-center space-x-1">
            <MapPin className="w-3 h-3 text-gray-655" />
            <span>{app.location || 'Remote'}</span>
          </span>
          {app.salaryNote && (
            <span className="flex items-center space-x-1">
              <DollarSign className="w-3 h-3 text-gray-655" />
              <span>{app.salaryNote}</span>
            </span>
          )}
          <span className="flex items-center space-x-1">
            <Calendar className="w-3 h-3 text-gray-655" />
            <span>Added {new Date(app.createdAt).toLocaleDateString()}</span>
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-2 shrink-0">
        {app.url && (
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl border border-white/5 text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            title="Visit Job Description URL"
          >
            <Globe className="w-4 h-4" />
          </a>
        )}
        <button
          onClick={() => onSelect(app._id)}
          className="p-2 rounded-xl border border-white/5 text-gray-400 hover:text-neon-blue hover:bg-neon-blue/5 transition-all flex items-center space-x-1.5 text-xs font-semibold"
          title="Inspect details"
        >
          <Eye className="w-4 h-4" />
          <span className="hidden sm:inline">Inspect</span>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(app._id);
          }}
          className="p-2 rounded-xl border border-white/5 text-gray-400 hover:text-neon-pink hover:bg-neon-pink/5 transition-all"
          title="Remove application"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ApplicationCard;
