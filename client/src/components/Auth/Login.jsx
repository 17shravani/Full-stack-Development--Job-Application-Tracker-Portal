import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, AlertTriangle, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center p-4">
      <div className="w-full max-w-md p-8 rounded-3xl glass-panel shadow-glass relative overflow-hidden">
        {/* Glow absolute decoration */}
        <div className="absolute -top-16 -left-16 w-32 h-32 bg-neon-blue/20 rounded-full blur-2xl pulsing-glow" />
        <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-neon-green/20 rounded-full blur-2xl pulsing-glow" />

        <div className="flex flex-col items-center space-y-2 mb-8 relative">
          <div className="p-3 bg-neon-blue/10 rounded-2xl border border-neon-blue/20 text-neon-blue mb-2">
            <LogIn className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white font-sans text-center">
            Sign In to ApexTrack
          </h2>
          <p className="text-xs text-gray-400 text-center">
            Unlock your premium cognitive job hunt workspace
          </p>
        </div>

        {errorMsg && (
          <div className="flex items-center space-x-2 p-3.5 mb-6 rounded-xl border border-neon-pink/20 bg-neon-pink/5 text-neon-pink text-xs">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
              EMAIL ADDRESS
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@company.com"
                className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/40 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
              PASSWORD
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-space-800 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/40 transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 rounded-xl text-sm font-semibold text-space-900 bg-gradient-to-r from-neon-blue to-neon-green hover:shadow-neon-blue transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating Session...' : 'Establish Secure Connection'}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-gray-400 relative">
          New to the workspace?{' '}
          <Link to="/register" className="text-neon-blue hover:underline">
            Register your profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
