import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ApplicationList from '../components/Applications/ApplicationList';
import ApplicationForm from '../components/Applications/ApplicationForm';
import ApplicationDetail from '../components/Applications/ApplicationDetail';
import Loader from '../components/Common/Loader';
import { Briefcase, Search, Filter, Plus } from 'lucide-react';

const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('ALL');

  // Modal & Drawer State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);

  useEffect(() => {
    loadApplications();
  }, []);

  useEffect(() => {
    filterApplications();
  }, [applications, searchTerm, stageFilter]);

  const loadApplications = async () => {
    setLoading(true);
    try {
      const response = await api.get('/applications');
      if (response.data.success) {
        setApplications(response.data.data);
      }
    } catch (error) {
      console.error('Failed to query applications list:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterApplications = () => {
    let result = [...applications];

    // Apply Search Heuristic
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      result = result.filter(
        (app) =>
          app.roleTitle.toLowerCase().includes(query) ||
          (app.companyName || app.companyId?.name || '').toLowerCase().includes(query)
      );
    }

    // Apply Stage filter
    if (stageFilter !== 'ALL') {
      result = result.filter((app) => app.stage === stageFilter);
    }

    setFilteredApps(result);
  };

  const handleCreateApp = async (formData) => {
    try {
      const response = await api.post('/applications', formData);
      if (response.data.success) {
        setIsFormOpen(false);
        loadApplications();
      }
    } catch (error) {
      console.error('Failed to create application:', error.message);
    }
  };

  const handleSelectApp = (id) => {
    setSelectedAppId(id);
    setIsDetailOpen(true);
  };

  const handleDeleteApp = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job application node? This will remove all checklists.')) return;
    try {
      const response = await api.delete(`/applications/${id}`);
      if (response.data.success) {
        setApplications((prev) => prev.filter((app) => app._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete application:', error.message);
    }
  };

  const handleUpdateStage = async (id, stage) => {
    try {
      const response = await api.patch(`/applications/${id}/stage`, { stage });
      if (response.data.success) {
        setApplications((prev) =>
          prev.map((app) => (app._id === id ? { ...app, stage } : app))
        );
      }
    } catch (error) {
      console.error('Failed to update application stage:', error.message);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-sans flex items-center space-x-2.5">
            <Briefcase className="w-8 h-8 text-neon-blue" />
            <span>Applications Repository</span>
          </h1>
          <p className="text-xs text-gray-400">
            Audit, filter, and inspect your full collection of career search channels
          </p>
        </div>
        
        <button
          onClick={() => setIsFormOpen(true)}
          className="px-5 py-3 rounded-xl text-xs font-semibold text-space-900 bg-gradient-to-r from-neon-blue to-neon-green hover:shadow-neon-blue transition-all flex items-center space-x-2 font-sans shrink-0"
        >
          <Plus className="w-4 h-4 text-space-900" />
          <span>Add Application</span>
        </button>
      </div>

      {/* High-Fidelity Filters & Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 rounded-3xl bg-space-950/40 border border-white/5 backdrop-blur-md">
        
        {/* Search */}
        <div className="sm:col-span-3 relative flex items-center">
          <Search className="absolute left-4 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by role title, keyword, or company..."
            className="w-full bg-space-800 border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/40"
          />
        </div>

        {/* Stage selection Filter */}
        <div className="relative flex items-center">
          <Filter className="absolute left-4 w-4 h-4 text-gray-500" />
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="w-full bg-space-800 border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-xs text-white focus:outline-none focus:border-neon-blue/40"
          >
            <option value="ALL">All Stages</option>
            <option value="SAVED">SAVED</option>
            <option value="APPLIED">APPLIED</option>
            <option value="OA">OA</option>
            <option value="SCREEN">SCREEN</option>
            <option value="TECH">TECH</option>
            <option value="HM">HM</option>
            <option value="OFFER">OFFER</option>
            <option value="REJECT">REJECT</option>
          </select>
        </div>

      </div>

      {/* Listing Content Panel */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-2 border-t-neon-blue border-r-transparent border-b-space-700 border-l-space-700 rounded-full animate-spin" />
        </div>
      ) : (
        <ApplicationList
          applications={filteredApps}
          onSelect={handleSelectApp}
          onDelete={handleDeleteApp}
          onNewClick={() => setIsFormOpen(true)}
        />
      )}

      {/* Creation Modal */}
      <ApplicationForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateApp}
      />

      {/* Drawer slide-over */}
      <ApplicationDetail
        isOpen={isDetailOpen}
        applicationId={selectedAppId}
        onClose={() => {
          setIsDetailOpen(false);
          loadApplications();
        }}
        onUpdateStage={handleUpdateStage}
      />

    </div>
  );
};

export default ApplicationsPage;
