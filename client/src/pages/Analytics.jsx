import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Loader from '../components/Common/Loader';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { BarChart3, TrendingUp, Calendar, Users } from 'lucide-react';

const AnalyticsPage = () => {
  const [funnelData, setFunnelData] = useState([]);
  const [velocityData, setVelocityData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const loadAnalyticsData = async () => {
    setLoading(true);
    try {
      const funnelRes = await api.get('/analytics/funnel');
      if (funnelRes.data.success) {
        const raw = funnelRes.data.data;
        const formatted = Object.entries(raw).map(([key, val]) => ({
          name: key,
          applications: val,
        }));
        setFunnelData(formatted);
      }

      const velocityRes = await api.get('/analytics/velocity');
      if (velocityRes.data.success) {
        setVelocityData(velocityRes.data.data);
      }

      const summaryRes = await api.get('/analytics/summary');
      if (summaryRes.data.success) {
        setSummary(summaryRes.data.data);
      }

    } catch (error) {
      console.error('Failed to load metrics charts:', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader size="lg" fullScreen />;
  }

  // Pre-configured pie chart allocations
  const pieData = summary ? [
    { name: 'Technical Assessments', value: summary.oa || 0, color: '#9d4edd' },
    { name: 'Interview Stages', value: (summary.screen || 0) + (summary.tech || 0) + (summary.hm || 0), color: '#00d2ff' },
    { name: 'Offers Converted', value: summary.offer || 0, color: '#00f5d4' },
    { name: 'Rejections Logged', value: summary.rejected || 0, color: '#ff007f' },
  ].filter(d => d.value > 0) : [];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-white font-sans flex items-center space-x-2.5">
          <BarChart3 className="w-8 h-8 text-neon-blue" />
          <span>Interactive Analytics Hub</span>
        </h1>
        <p className="text-xs text-gray-400">
          Statistically audit search intensities, conversion parameters, and response profiles
        </p>
      </div>

      {/* Grid Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Funnel chart */}
        <div className="p-6 rounded-3xl glass-panel flex flex-col space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-neon-blue" />
            <span>Search Conversion Funnel</span>
          </h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData}>
                <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#00d2ff', fontSize: '11px' }}
                />
                <Bar dataKey="applications" fill="#00d2ff" radius={[8, 8, 0, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.name === 'OFFER' ? '#00f5d4' : entry.name === 'REJECT' ? '#ff007f' : '#00d2ff'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Velocity Chart */}
        <div className="p-6 rounded-3xl glass-panel flex flex-col space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-neon-purple" />
            <span>Weekly Intensity Velocity</span>
          </h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={velocityData}>
                <XAxis dataKey="week" stroke="#6b7280" fontSize={10} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#9d4edd', fontSize: '11px' }}
                />
                <Line type="monotone" dataKey="count" stroke="#9d4edd" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Distribution chart */}
        {pieData.length > 0 && (
          <div className="p-6 rounded-3xl glass-panel flex flex-col space-y-4 lg:col-span-2">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Users className="w-4 h-4 text-neon-green" />
              <span>Pipeline Stage Allocations</span>
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
              <div className="h-48 w-48 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legends */}
              <div className="space-y-3">
                {pieData.map((entry) => (
                  <div key={entry.name} className="flex items-center space-x-3 text-xs">
                    <div className="w-3.5 h-3.5 rounded-md" style={{ backgroundColor: entry.color }} />
                    <span className="text-gray-400 font-sans font-medium">{entry.name}:</span>
                    <span className="font-extrabold text-white">{entry.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AnalyticsPage;
