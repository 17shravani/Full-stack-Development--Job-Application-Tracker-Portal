import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User, Bell, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/5 bg-space-900/85 backdrop-blur-md px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="bg-gradient-to-tr from-neon-blue to-neon-green p-2 rounded-xl shadow-neon-blue">
          <Briefcase className="w-5 h-5 text-space-900" />
        </div>
        <Link to="/" className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-silver to-neon-blue bg-clip-text text-transparent">
          ApexTrack
        </Link>
        <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold rounded-full border border-neon-blue/30 text-neon-blue bg-neon-blue/5">
          PRO EDITION
        </span>
      </div>

      {user ? (
        <div className="flex items-center space-x-6">
          <button className="relative p-1.5 rounded-lg border border-white/5 text-gray-400 hover:text-white hover:bg-space-800 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-neon-pink rounded-full" />
          </button>
          
          <div className="flex items-center space-x-3 pl-4 border-l border-white/10">
            <div className="flex flex-col text-right hidden md:flex">
              <span className="text-xs font-semibold text-white">{user.name}</span>
              <span className="text-[10px] text-gray-500">{user.email}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-space-800 border border-white/10 flex items-center justify-center text-neon-blue font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              
              <button
                onClick={logout}
                title="Logout Securely"
                className="p-1.5 rounded-lg border border-white/5 text-gray-400 hover:text-neon-pink hover:bg-neon-pink/5 hover:border-neon-pink/20 transition-all"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center space-x-4">
          <Link
            to="/login"
            className="text-xs font-semibold text-gray-300 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 text-xs font-semibold text-space-900 bg-gradient-to-r from-neon-blue to-neon-green hover:shadow-neon-blue rounded-xl transition-all font-sans"
          >
            Claim Workspace
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
