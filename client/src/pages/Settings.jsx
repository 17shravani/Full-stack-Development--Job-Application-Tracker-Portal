import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Settings, Shield, Mail, Key, Sparkles, BookOpen } from 'lucide-react';

const SettingsPage = () => {
  const { user } = useAuth();
  const [smtpServer, setSmtpServer] = useState('smtp.gmail.com');
  const [smtpUser, setSmtpUser] = useState('developer@gmail.com');
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-white font-sans flex items-center space-x-2.5">
          <Settings className="w-8 h-8 text-neon-blue" />
          <span>Workspace Settings</span>
        </h1>
        <p className="text-xs text-gray-400">
          Configure security states, notification queues, and developer profile attributes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Navigation tabs */}
        <div className="flex flex-col space-y-2">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center space-x-2 border transition-all ${
              activeTab === 'profile'
                ? 'bg-neon-blue/10 border-neon-blue/20 text-neon-blue'
                : 'bg-space-850/40 border-transparent text-gray-400 hover:text-white hover:bg-space-800'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Profile Nodes</span>
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center space-x-2 border transition-all ${
              activeTab === 'notifications'
                ? 'bg-neon-blue/10 border-neon-blue/20 text-neon-blue'
                : 'bg-space-850/40 border-transparent text-gray-400 hover:text-white hover:bg-space-800'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Reminders & SMTP</span>
          </button>
          <button
            onClick={() => setActiveTab('documentation')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center space-x-2 border transition-all ${
              activeTab === 'documentation'
                ? 'bg-neon-blue/10 border-neon-blue/20 text-neon-blue'
                : 'bg-space-850/40 border-transparent text-gray-400 hover:text-white hover:bg-space-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>ATS Guides</span>
          </button>
        </div>

        {/* Configurations Forms */}
        <div className="md:col-span-3 glass-panel p-8 rounded-3xl relative overflow-hidden">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Shield className="w-5 h-5 text-neon-blue" />
                <span>Active Developer Profile</span>
              </h3>
              <div className="h-px bg-white/5" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div className="space-y-1.5">
                  <span className="text-gray-400 font-medium">FULL NAME</span>
                  <div className="p-3 bg-space-800 border border-white/10 rounded-xl text-white">
                    {user?.name}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <span className="text-gray-400 font-medium">EMAIL NODE</span>
                  <div className="p-3 bg-space-800 border border-white/10 rounded-xl text-white">
                    {user?.email}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Mail className="w-5 h-5 text-neon-green" />
                <span>SMTP Notifications Queue</span>
              </h3>
              <div className="h-px bg-white/5" />
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400">SMTP SERVER HOST</label>
                  <input
                    type="text"
                    value={smtpServer}
                    onChange={(e) => setSmtpServer(e.target.value)}
                    className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400">SMTP USER USERNAME</label>
                  <input
                    type="email"
                    value={smtpUser}
                    onChange={(e) => setSmtpUser(e.target.value)}
                    className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'documentation' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-neon-purple" />
                <span>ATS Optimization Guides</span>
              </h3>
              <div className="h-px bg-white/5" />
              <p className="text-xs text-gray-400 leading-relaxed">
                Applicant Tracking Systems (ATS) scan for matching credentials when checking profiles. 
                Use the **AI Keyword Extractor drawer** inside your dashboard cards. Paste the raw job description, and add the highlighted skills to your resume keywords checklist to maximize technical score alignments.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
