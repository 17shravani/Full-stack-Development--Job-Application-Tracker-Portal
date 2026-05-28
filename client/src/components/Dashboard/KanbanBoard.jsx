import React from 'react';
import { Eye, ExternalLink, Calendar, MapPin } from 'lucide-react';

const KanbanBoard = ({ applications, onSelect, onUpdateStage }) => {
  const STAGES = ['SAVED', 'APPLIED', 'OA', 'SCREEN', 'TECH', 'HM', 'OFFER', 'REJECT'];

  const getStageColor = (stage) => {
    switch (stage) {
      case 'SAVED': return 'border-t-gray-500 bg-gray-500/5';
      case 'APPLIED': return 'border-t-neon-blue bg-neon-blue/5';
      case 'OA': return 'border-t-neon-purple bg-neon-purple/5';
      case 'SCREEN': return 'border-t-yellow-500 bg-yellow-500/5';
      case 'TECH': return 'border-t-orange-500 bg-orange-500/5';
      case 'HM': return 'border-t-pink-500 bg-pink-500/5';
      case 'OFFER': return 'border-t-neon-green bg-neon-green/5';
      case 'REJECT': return 'border-t-neon-pink bg-neon-pink/5';
      default: return 'border-t-gray-500';
    }
  };

  const getStageLabelColor = (stage) => {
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-4">
      {STAGES.map((stage) => {
        const stageApps = applications.filter((app) => app.stage === stage);
        
        return (
          <div
            key={stage}
            className="flex flex-col space-y-4 min-w-[240px] p-4 rounded-3xl bg-space-950/40 border border-white/5"
          >
            {/* Stage Title Header */}
            <div className="flex items-center justify-between px-1">
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getStageLabelColor(stage)}`}>
                {stage}
              </span>
              <span className="text-xs text-gray-500 font-semibold">{stageApps.length}</span>
            </div>

            {/* Stage Cards Container */}
            <div className="flex-1 space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {stageApps.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 rounded-2xl border border-dashed border-white/5 opacity-55">
                  <p className="text-[10px] text-gray-600 font-sans">No applications</p>
                </div>
              ) : (
                stageApps.map((app) => (
                  <div
                    key={app._id}
                    onClick={() => onSelect(app._id)}
                    className={`p-4 rounded-2xl glass-panel border-t-2 ${getStageColor(stage)} hover:border-r hover:border-b hover:border-l hover:border-white/20 transition-all cursor-pointer group relative`}
                  >
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-white group-hover:text-neon-blue transition-colors truncate">
                        {app.roleTitle}
                      </h4>
                      <p className="text-[10px] text-gray-400 font-semibold truncate">
                        {app.companyName || app.companyId?.name}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/5 text-[9px] text-gray-500 font-sans">
                      <span className="flex items-center space-x-1 truncate max-w-[120px]">
                        <MapPin className="w-3 h-3 text-gray-600" />
                        <span>{app.location || 'Remote'}</span>
                      </span>
                      <button
                        title="Inspect full details"
                        className="p-1 rounded bg-white/5 border border-white/10 text-gray-400 group-hover:text-white group-hover:bg-neon-blue/20 transition-all"
                      >
                        <Eye className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
