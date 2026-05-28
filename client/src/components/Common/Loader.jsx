import React from 'react';

const Loader = ({ size = 'md', fullScreen = false }) => {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-4',
    lg: 'w-16 h-16 border-4',
  };

  const loaderContent = (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        {/* Outer glowing pulsing ring */}
        <div className={`${size === 'lg' ? 'w-20 h-20' : size === 'md' ? 'w-14 h-14' : 'w-10 h-10'} rounded-full border border-neon-blue/20 pulsing-glow absolute -top-2 -left-2`} />
        {/* Main rotating ring */}
        <div className={`${sizeClasses[size]} rounded-full border-t-neon-blue border-r-transparent border-b-space-700 border-l-space-700 animate-spin`} />
      </div>
      {size === 'lg' && (
        <p className="text-sm font-semibold tracking-wider text-neon-blue/80 animate-pulse font-sans">
          SYNCHRONIZING SECURE APEX ECOSYSTEM...
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-space-900/90 backdrop-blur-md">
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
};

export default Loader;
