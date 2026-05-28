import React, { useState, useEffect } from 'react';
import { X, Calendar, Sparkles, CheckSquare, Plus, Mail, MessageSquare, ShieldAlert, Award, FileText } from 'lucide-react';
import api from '../../services/api';
import TaskForm from '../Tasks/TaskForm';
import TaskList from '../Tasks/TaskList';

const ApplicationDetail = ({ isOpen, applicationId, onClose, onUpdateStage }) => {
  const [app, setApp] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [profileSkills, setProfileSkills] = useState('javascript, react, node.js, express, mongodb, git');
  const [newNote, setNewNote] = useState('');
  const [notes, setNotes] = useState([]);

  // Mock notes storage since DB collection is local but simple to bind
  useEffect(() => {
    if (applicationId && isOpen) {
      loadApplicationDetails();
    }
  }, [applicationId, isOpen]);

  const loadApplicationDetails = async () => {
    setLoading(true);
    try {
      const appRes = await api.get(`/applications/${applicationId}`);
      if (appRes.data.success) {
        setApp(appRes.data.data);
      }
      
      const taskRes = await api.get(`/tasks/application/${applicationId}`);
      if (taskRes.data.success) {
        setTasks(taskRes.data.data);
      }

      // Restore simulated notes from localStorage
      const savedNotes = localStorage.getItem(`notes_${applicationId}`);
      setNotes(savedNotes ? JSON.parse(savedNotes) : [
        { id: 1, content: 'Initialized application workspace.', date: new Date().toLocaleDateString() }
      ]);

    } catch (error) {
      console.error('Failed to load application detail specs:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const response = await api.post('/tasks', {
        applicationId,
        ...taskData
      });
      if (response.data.success) {
        setTasks((prev) => [...prev, response.data.data].sort((a,b) => new Date(a.dueAt) - new Date(b.dueAt)));
      }
    } catch (err) {
      console.error('Failed to register task node:', err.message);
    }
  };

  const handleToggleTask = async (taskId, done) => {
    try {
      const response = await api.patch(`/tasks/${taskId}`, { done });
      if (response.data.success) {
        setTasks((prev) => prev.map(t => t._id === taskId ? response.data.data : t));
      }
    } catch (err) {
      console.error('Failed to update task state:', err.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const response = await api.delete(`/tasks/${taskId}`);
      if (response.data.success) {
        setTasks((prev) => prev.filter(t => t._id !== taskId));
      }
    } catch (err) {
      console.error('Failed to delete task node:', err.message);
    }
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote) return;
    const noteNode = {
      id: Date.now(),
      content: newNote,
      date: new Date().toLocaleDateString()
    };
    const updated = [noteNode, ...notes];
    setNotes(updated);
    localStorage.setItem(`notes_${applicationId}`, JSON.stringify(updated));
    setNewNote('');
  };

  // Perform client-side heuristics AI keyword extraction
  const handleAIExtract = async () => {
    if (!app || !app.jdText) return;
    
    // Simulate smart backend dispatch for NLP match
    const skillList = [
      'javascript', 'typescript', 'python', 'java', 'react', 'node.js', 
      'express', 'mongodb', 'postgresql', 'aws', 'docker', 'kubernetes', 'git'
    ];
    const jdLower = app.jdText.toLowerCase();
    const matches = skillList.filter(skill => jdLower.includes(skill));

    try {
      // Direct API update to preserve extracted tags
      const res = await api.put(`/applications/${applicationId}`, {
        ...app,
        skills: matches
      });
      if (res.data.success) {
        setApp(res.data.data);
      }
    } catch (err) {
      console.error('AI parser error:', err.message);
    }
  };

  // Calculate ATS match percent ratio
  const calculateMatchScore = () => {
    if (!app || !app.skills || app.skills.length === 0) return 0;
    const mine = profileSkills.toLowerCase().split(',').map(s => s.trim());
    const matches = app.skills.filter(s => mine.includes(s.toLowerCase()));
    return Math.round((matches.length / app.skills.length) * 100);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-space-850 border-l border-white/10 shadow-2xl flex flex-col h-full animate-slide-in">
      
      {/* Detail Header */}
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-white tracking-tight">{app?.roleTitle}</h2>
          <p className="text-xs text-neon-blue font-semibold">{app?.companyName || app?.companyId?.name}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-t-neon-blue border-r-transparent border-b-space-700 border-l-space-700 rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* Navigation Tabs */}
          <div className="flex border-b border-white/5 bg-space-900/50 text-xs">
            {['overview', 'skills', 'checklist', 'journal'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 text-center py-3 font-semibold uppercase tracking-wider transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-neon-blue text-neon-blue'
                    : 'text-gray-500 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab content panel */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {activeTab === 'overview' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-space-800 border border-white/5">
                    <span className="text-[10px] font-bold text-gray-500 block uppercase">STAGE</span>
                    <select
                      value={app?.stage}
                      onChange={(e) => onUpdateStage(app._id, e.target.value)}
                      className="mt-1 bg-transparent text-white font-semibold focus:outline-none"
                    >
                      {['SAVED', 'APPLIED', 'OA', 'SCREEN', 'TECH', 'HM', 'OFFER', 'REJECT'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="p-4 rounded-2xl bg-space-800 border border-white/5">
                    <span className="text-[10px] font-bold text-gray-500 block uppercase">SOURCE CHANNEL</span>
                    <span className="text-white font-semibold block mt-1">{app?.source || 'LinkedIn'}</span>
                  </div>
                </div>

                {app?.salaryNote && (
                  <div className="p-4 rounded-2xl bg-space-800 border border-white/5 text-xs">
                    <span className="text-[10px] font-bold text-gray-500 block uppercase">COMPENSATION TARGET</span>
                    <span className="text-white font-semibold block mt-1">{app.salaryNote}</span>
                  </div>
                )}

                {app?.jdText ? (
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-gray-400 block uppercase">JOB OVERVIEW</span>
                    <div className="p-4 rounded-2xl bg-space-900 border border-white/5 max-h-48 overflow-y-auto text-[11px] text-gray-400 leading-relaxed font-sans">
                      {app.jdText}
                    </div>
                  </div>
                ) : (
                  <div className="p-6 text-center rounded-2xl bg-space-900 border border-dashed border-white/5">
                    <p className="text-xs text-gray-500 font-sans">No Job Description text loaded for analysis.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-space-800 border border-white/5 space-y-3">
                  <h4 className="text-xs font-bold text-white flex items-center space-x-1">
                    <Award className="w-4 h-4 text-neon-blue" />
                    <span>AI Keyword Alignment & Match Scorer</span>
                  </h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                    Press parse to identify skill tokens from the Job Description and compare them with your local profile skillsets.
                  </p>
                  <button
                    onClick={handleAIExtract}
                    disabled={!app?.jdText}
                    className="px-4 py-2 bg-neon-blue hover:shadow-neon-blue text-space-900 text-[10px] font-bold rounded-lg transition-all"
                  >
                    🚀 Trigger ATS Skill Extraction
                  </button>
                </div>

                {app?.skills && app.skills.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Score circle */}
                    <div className="p-4 rounded-2xl bg-space-800 border border-white/5 flex flex-col items-center justify-center space-y-2">
                      <span className="text-[10px] font-bold text-gray-500 block uppercase">ATS COMPATIBILITY</span>
                      <div className="relative flex items-center justify-center">
                        {/* Circular progress gauge */}
                        <svg className="w-20 h-20 transform -rotate-90">
                          <circle cx="40" cy="40" r="34" className="stroke-space-900 fill-transparent" strokeWidth="6" />
                          <circle
                            cx="40" cy="40" r="34"
                            className="stroke-neon-blue fill-transparent transition-all duration-1000"
                            strokeWidth="6"
                            strokeDasharray={2 * Math.PI * 34}
                            strokeDashoffset={2 * Math.PI * 34 * (1 - calculateMatchScore() / 100)}
                          />
                        </svg>
                        <span className="absolute text-sm font-bold text-white">{calculateMatchScore()}%</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-space-800 border border-white/5 space-y-2 text-xs">
                      <span className="text-[10px] font-bold text-gray-500 block uppercase">EXTRACTED TAGS</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {app.skills.map((skill) => {
                          const hasSkill = profileSkills.toLowerCase().includes(skill.toLowerCase());
                          return (
                            <span
                              key={skill}
                              className={`px-2 py-0.5 text-[9px] font-semibold rounded-md border ${
                                hasSkill
                                  ? 'bg-neon-green/5 border-neon-green/20 text-neon-green'
                                  : 'bg-neon-pink/5 border-neon-pink/20 text-neon-pink'
                              }`}
                            >
                              {skill}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'checklist' && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                  <CheckSquare className="w-4 h-4 text-neon-green" />
                  <span>Interview Readiness Checklist</span>
                </h4>
                <TaskForm onAddTask={handleAddTask} />
                <TaskList
                  tasks={tasks}
                  onToggleComplete={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                />
              </div>
            )}

            {activeTab === 'journal' && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                  <MessageSquare className="w-4 h-4 text-neon-purple" />
                  <span>Interactive Application Journal</span>
                </h4>
                
                <form onSubmit={handleAddNote} className="space-y-2">
                  <textarea
                    required
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Log conversation specs or interview progress details..."
                    rows={3}
                    className="w-full bg-space-800 border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-gray-655 focus:outline-none focus:border-neon-blue/40 resize-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-neon-purple text-white text-[10px] font-bold rounded-lg hover:shadow-neon-pink transition-all"
                  >
                    Commit Note Entry
                  </button>
                </form>

                <div className="space-y-3 pt-2">
                  {notes.map((note) => (
                    <div key={note.id} className="p-3 bg-space-900 border border-white/5 rounded-xl space-y-1 text-xs">
                      <span className="text-[9px] text-gray-500 font-sans block">{note.date}</span>
                      <p className="text-gray-300 font-sans leading-relaxed">{note.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </>
      )}

    </div>
  );
};

export default ApplicationDetail;
