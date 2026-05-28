import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, BarChart3, Settings, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Applications', path: '/applications', icon: Briefcase },
    { name: 'Analytics Hub', path: '/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-white/5 bg-space-900/90 h-[calc(100vh-73px)] p-4 flex flex-col justify-between hidden md:flex">
      <div className="space-y-6">
        <p className="text-[10px] font-bold text-gray-500 tracking-widest uppercase px-3">
          WORKSPACE NAVIGATION
        </p>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20 shadow-neon-blue'
                      : 'text-gray-400 hover:text-white hover:bg-space-800 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-3 bg-space-800/40 rounded-2xl border border-white/5 space-y-3">
        <div className="flex items-center space-x-2 text-neon-green">
          <HelpCircle className="w-4 h-4" />
          <span className="text-xs font-semibold">Help & Guides</span>
        </div>
        <p className="text-[10px] text-gray-500 leading-relaxed">
          Need quick tips on optimizing resume ATS scores? Visit our system setup documentation guides.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
