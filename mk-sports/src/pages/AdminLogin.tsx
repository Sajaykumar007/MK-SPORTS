import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Trophy } from 'lucide-react';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // ⚠️ IMPORTANT: Unga admin password-ah ippodi maathunga
  // Production-la Supabase authentication use pannanum
  const ADMIN_PASSWORD = "mksports2026";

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
    <div className="min-h-screen flex items-center justify-center bg-brand-black px-4 pt-20">
      <div className="max-w-md w-full">
        <div className="bg-brand-dark border border-white/10 p-10 rounded-lg text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-orange/10 rounded-full mb-6">
            <Lock className="w-8 h-8 text-brand-orange" />
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy className="w-6 h-6 text-brand-orange" />
            <h1 className="font-display text-2xl text-white">ADMIN PANEL</h1>
          </div>
          <p className="text-gray-400 text-sm mb-8">MK Sports and Organisations</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2 text-left">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="Enter admin password"
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-3 rounded focus:border-brand-orange focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="btn-shine w-full bg-brand-orange hover:bg-brand-orange-dark text-white py-3.5 rounded-sm font-bold text-sm uppercase tracking-wider transition-all"
            >
              Login to Dashboard
            </button>
          </form>

          <p className="text-xs text-gray-500 mt-6">
            Default password: <span className="text-brand-gold">mksports2026</span>
            <br />Change it in AdminLogin.tsx file
          </p>
        </div>
      </div>
    </div>
  );
}