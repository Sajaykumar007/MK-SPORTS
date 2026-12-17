import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Trophy } from 'lucide-react';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const ADMIN_PASSWORD = 'mksports2026';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem('mk_admin_session', 'true');
      navigate('/admin');
    } else {
      setError('Invalid password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-md w-full">
        <div className="glass-card animated-border p-10 rounded-xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-orange/15 border border-brand-orange/30 rounded-2xl mb-6">
            <Lock className="w-8 h-8 text-brand-orange" />
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy className="w-6 h-6 text-brand-orange" />
            <h1 className="font-display text-3xl text-white">ADMIN PANEL</h1>
          </div>
          <p className="text-gray-400 text-sm mb-8">MK Sports and Organisations</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2 text-left">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter admin password"
                className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              className="btn-shine w-full bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-3.5 rounded-lg font-bold text-sm uppercase tracking-wider transition-all"
            >
              Login to Dashboard
            </button>
          </form>

          <p className="text-xs text-gray-500 mt-6">
            Default password: <span className="text-brand-gold">mksports2026</span>
            <br />
            Change it in AdminLogin.tsx file
          </p>
        </div>
      </div>
    </div>
  );
}
