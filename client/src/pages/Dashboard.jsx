import React, { useState, useEffect } from 'react';
import api from '../services/api';
import StatsCard from '../components/Dashboard/StatsCard';
import KanbanBoard from '../components/Dashboard/KanbanBoard';
import ApplicationForm from '../components/Applications/ApplicationForm';
import ApplicationDetail from '../components/Applications/ApplicationDetail';
import Loader from '../components/Common/Loader';
import { LayoutDashboard, Plus, Briefcase, Trophy, Sparkles, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const summaryRes = await api.get('/analytics/summary');
      if (summaryRes.data.success) {
        setSummary(summaryRes.data.data);
      }

      const appsRes = await api.get('/applications');
      if (appsRes.data.success) {
        setApplications(appsRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load dashboard operational aggregates:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateApp = async (formData) => {
    try {
      const response = await api.post('/applications', formData);
      if (response.data.success) {
        setIsFormOpen(false);
        loadDashboardData();
      }
    } catch (error) {
      console.error('Failed to create application entry:', error.message);
    }
  };

  const handleSelectApp = (id) => {
    setSelectedAppId(id);
    setIsDetailOpen(true);
  };

  const handleUpdateStage = async (id, stage) => {
    try {
      const response = await api.patch(`/applications/${id}/stage`, { stage });
      if (response.data.success) {
        // Optimistically update locally
        setApplications((prev) =>
          prev.map((app) => (app._id === id ? { ...app, stage } : app))
        );
        loadDashboardData();
      }
    } catch (error) {
      console.error('Failed to patch stage attribute:', error.message);
    }
  };

  if (loading && !summary) {
    return <Loader size="lg" fullScreen />;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-sans flex items-center space-x-2.5">
            <LayoutDashboard className="w-8 h-8 text-neon-blue" />
            <span>Dashboard Workspace</span>
          </h1>
          <p className="text-xs text-gray-400">
            Unified cockpit orchestrating pipelines, checklists, and resume keyword match ratios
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

      {/* Statistics aggregates widgets */}
      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="TOTAL INBOUNDS"
            value={summary.total || 0}
            icon={Briefcase}
            color="blue"
            description="Active tracking nodes in system"
          />
          <StatsCard
            title="INTERVIEW PIPELINES"
            value={(summary.screen || 0) + (summary.tech || 0) + (summary.hm || 0)}
            icon={Sparkles}
            color="purple"
            description="Active interview assessment slots"
          />
          <StatsCard
            title="OFFERS CONVERTED"
            value={summary.offer || 0}
            icon={Trophy}
            color="green"
            description="Successful placements generated"
          />
          <StatsCard
            title="ATS CONVERSION"
            value={`${summary.responseRate || 0}%`}
            icon={CheckCircle}
            color="pink"
            description="Applied documents returning feedback"
          />
        </div>
      )}

      {/* Main Kanban Board Container */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white font-sans">Active Pipeline Flow</h3>
        <KanbanBoard
          applications={applications}
          onSelect={handleSelectApp}
          onUpdateStage={handleUpdateStage}
        />
      </div>

      {/* Inbound Form Modal */}
      <ApplicationForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateApp}
      />

      {/* Card inspection Slide-over */}
      <ApplicationDetail
        isOpen={isDetailOpen}
        applicationId={selectedAppId}
        onClose={() => {
          setIsDetailOpen(false);
          loadDashboardData();
        }}
        onUpdateStage={handleUpdateStage}
      />

    </div>
  );
};

export default Dashboard;
