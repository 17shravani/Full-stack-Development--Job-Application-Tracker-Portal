import React from 'react';

const StatsCard = ({ title, value, icon: Icon, color = 'blue', description }) => {
  const colors = {
    blue: 'from-neon-blue/10 to-neon-blue/5 border-neon-blue/20 text-neon-blue shadow-neon-blue',
    green: 'from-neon-green/10 to-neon-green/5 border-neon-green/20 text-neon-green shadow-neon-green',
    pink: 'from-neon-pink/10 to-neon-pink/5 border-neon-pink/20 text-neon-pink shadow-neon-pink',
    purple: 'from-neon-purple/10 to-neon-purple/5 border-neon-purple/20 text-neon-purple shadow-neon-purple',
  };

  return (
    <div className={`p-6 rounded-3xl bg-gradient-to-tr ${colors[color]} border shadow-sm relative overflow-hidden backdrop-blur-md`}>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">{title}</p>
          <h3 className="text-3xl font-extrabold text-white tracking-tight">{value}</h3>
          {description && (
            <p className="text-[10px] text-gray-500 leading-none">{description}</p>
          )}
        </div>
        <div className={`p-3.5 bg-white/5 border border-white/10 rounded-2xl`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
