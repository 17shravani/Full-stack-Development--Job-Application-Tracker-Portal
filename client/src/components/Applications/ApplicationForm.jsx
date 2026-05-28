import React, { useState, useEffect } from 'react';
import { X, Briefcase, Building, MapPin, DollarSign, Globe, Info } from 'lucide-react';

const ApplicationForm = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [companyName, setCompanyName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [location, setLocation] = useState('');
  const [salaryNote, setSalaryNote] = useState('');
  const [url, setUrl] = useState('');
  const [source, setSource] = useState('LinkedIn');
  const [stage, setStage] = useState('SAVED');
  const [jdText, setJdText] = useState('');

  useEffect(() => {
    if (initialData) {
      setCompanyName(initialData.companyName || '');
      setRoleTitle(initialData.roleTitle || '');
      setLocation(initialData.location || '');
      setSalaryNote(initialData.salaryNote || '');
      setUrl(initialData.url || '');
      setSource(initialData.source || 'LinkedIn');
      setStage(initialData.stage || 'SAVED');
      setJdText(initialData.jdText || '');
    } else {
      setCompanyName('');
      setRoleTitle('');
      setLocation('');
      setSalaryNote('');
      setUrl('');
      setSource('LinkedIn');
      setStage('SAVED');
      setJdText('');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      companyName,
      roleTitle,
      location,
      salaryNote,
      url,
      source,
      stage,
      jdText,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-space-900/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-space-850 border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Briefcase className="w-5 h-5 text-neon-blue" />
            <span>{initialData ? 'Update Core Details' : 'Integrate New Application'}</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-4 pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400">COMPANY NAME</label>
              <div className="relative">
                <Building className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g., Google"
                  className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400">ROLE TITLE</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  required
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="e.g., Software Engineer"
                  className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400">LOCATION</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Remote / New York"
                  className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400">COMPENSATION NOTE</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={salaryNote}
                  onChange={(e) => setSalaryNote(e.target.value)}
                  placeholder="e.g., $120k/yr + options"
                  className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400">STAGE</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-neon-blue/40"
              >
                <option value="SAVED">SAVED</option>
                <option value="APPLIED">APPLIED</option>
                <option value="OA">OA (Online Assessment)</option>
                <option value="SCREEN">SCREEN</option>
                <option value="TECH">TECH INTERVIEW</option>
                <option value="HM">HM (Hiring Manager)</option>
                <option value="OFFER">OFFER</option>
                <option value="REJECT">REJECT</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400">SOURCE CHANNEL</label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-neon-blue/40"
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Indeed">Indeed</option>
                <option value="Company Portal">Company Portal</option>
                <option value="Referral">Referral</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400">JOB DESCRIPTION URL</label>
              <div className="relative">
                <Globe className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://careers.google.com/..."
                  className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 flex items-center space-x-1">
              <span>JOB DESCRIPTION TEXT (FOR AI ANALYSIS)</span>
              <Info className="w-3 h-3 text-neon-blue hover:text-white transition-colors cursor-pointer" title="Paste job details here to automatically parse matching skills" />
            </label>
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste full job description text here..."
              rows={4}
              className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40 resize-none"
            />
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 border border-transparent hover:bg-white/5 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs font-semibold text-space-900 bg-gradient-to-r from-neon-blue to-neon-green hover:shadow-neon-blue transition-all"
            >
              {initialData ? 'Save Modifications' : 'Initialize Integration'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default ApplicationForm;
