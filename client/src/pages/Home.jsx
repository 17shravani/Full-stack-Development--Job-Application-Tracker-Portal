import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Briefcase, BarChart3, Search, Sparkles, CheckCircle2 } from 'lucide-react';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="relative min-h-[calc(100vh-73px)] flex flex-col justify-between overflow-hidden">
      {/* Background neon gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-3xl pulsing-glow pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-16 flex flex-col items-center text-center space-y-8 relative z-10">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-space-800/60 backdrop-blur-md text-xs text-gray-300">
          <Sparkles className="w-3.5 h-3.5 text-neon-blue animate-pulse" />
          <span>Unlock Smarter Career Progression Channels</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-sans text-white max-w-3xl leading-[1.1]">
          Master Your Job Hunt with{' '}
          <span className="bg-gradient-to-r from-neon-blue via-neon-green to-neon-purple bg-clip-text text-transparent">
            Cognitive Intelligence
          </span>
        </h1>

        <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
          Ditch raw spreadsheets. ApexTrack aggregates your applications, checklists, contacts, and custom ATS keyword scores in one visually premium glassmorphic dashboard.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to={user ? '/dashboard' : '/register'}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-space-900 bg-gradient-to-r from-neon-blue to-neon-green hover:shadow-neon-blue transition-all flex items-center justify-center space-x-2.5 font-sans"
          >
            <span>{user ? 'Enter Console' : 'Initialize Workspace'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#features"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white border border-white/10 bg-space-850/40 hover:bg-space-800/80 transition-all flex items-center justify-center"
          >
            Explore Specifications
          </a>
        </div>
      </div>

      {/* Features Grid */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-16 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 rounded-3xl glass-panel glass-panel-hover flex flex-col space-y-4">
          <div className="p-3 bg-neon-blue/10 rounded-2xl border border-neon-blue/20 text-neon-blue w-fit">
            <Briefcase className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Visual Pipeline</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Manage application lifecycles from Saved to Offer using an interactive, single-click Kanban board featuring dynamic transitions.
          </p>
        </div>

        <div className="p-6 rounded-3xl glass-panel glass-panel-hover flex flex-col space-y-4">
          <div className="p-3 bg-neon-green/10 rounded-2xl border border-neon-green/20 text-neon-green w-fit">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">JD Keyword Scoring</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Paste Job Descriptions to instantly extract core skills, compile matching checklists, and optimize your resume before submitting.
          </p>
        </div>

        <div className="p-6 rounded-3xl glass-panel glass-panel-hover flex flex-col space-y-4">
          <div className="p-3 bg-neon-purple/10 rounded-2xl border border-neon-purple/20 text-neon-purple w-fit">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Analytical Metrics</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Monitor search intensities with weekly velocity lines and examine funnel breakdowns from technical assessments to HM offers.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-8 text-center text-[10px] text-gray-500 tracking-wider uppercase bg-space-950/20">
        &copy; {new Date().getFullYear()} APEXTRACK COGNITIVE INC. DEPLOYED WITH FULL STACK MERN INTEGRITY.
      </footer>
    </div>
  );
};

export default Home;
