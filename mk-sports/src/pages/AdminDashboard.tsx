import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, MessageSquare, LogOut, Trophy, Trash2, Mail, Phone, Calendar } from 'lucide-react';

type Registration = {
  id: string;
  studentName: string;
  parentName: string;
  dob: string;
  gender: string;
  mobile: string;
  email: string;
  address: string;
  sport: string;
  level: string;
  timing: string;
  createdAt: string;
};

type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'registrations' | 'enquiries'>('registrations');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const session = localStorage.getItem('mk_admin_session');
    if (!session) {
      navigate('/admin/login');
      return;
    }
    loadData();
  }, [navigate]);

  const loadData = () => {
    const regs = JSON.parse(localStorage.getItem('mk_registrations') || '[]');
    const enqs = JSON.parse(localStorage.getItem('mk_enquiries') || '[]');
    setRegistrations(regs);
    setEnquiries(enqs);
  };

  const handleLogout = () => {
    localStorage.removeItem('mk_admin_session');
    navigate('/admin/login');
  };

  const deleteRegistration = (id: string) => {
    if (confirm('Are you sure you want to delete this registration?')) {
      const updated = registrations.filter(r => r.id !== id);
      localStorage.setItem('mk_registrations', JSON.stringify(updated));
      setRegistrations(updated);
    }
  };

  const deleteEnquiry = (id: string) => {
    if (confirm('Are you sure you want to delete this enquiry?')) {
      const updated = enquiries.filter(e => e.id !== id);
      localStorage.setItem('mk_enquiries', JSON.stringify(updated));
      setEnquiries(updated);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Trophy className="w-10 h-10 text-brand-orange" />
            <div>
              <h1 className="font-display text-3xl text-white">ADMIN DASHBOARD</h1>
              <p className="text-gray-400 text-sm">MK Sports and Organisations</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/5 hover:bg-red-500/20 text-white hover:text-red-400 px-5 py-2.5 rounded-sm font-semibold text-sm uppercase tracking-wider transition-all border border-white/10"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-brand-dark border border-white/5 p-6 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-orange/10 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Total Registrations</p>
                <p className="font-display text-3xl text-white">{registrations.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-brand-dark border border-white/5 p-6 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-brand-gold" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Total Enquiries</p>
                <p className="font-display text-3xl text-white">{enquiries.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-brand-dark border border-white/5 p-6 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
                <Trophy className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Active Programs</p>
                <p className="font-display text-3xl text-white">6</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-white/10">
          <button
            onClick={() => setActiveTab('registrations')}
            className={`px-6 py-3 font-bold text-xs uppercase tracking-wider transition-all border-b-2 ${
              activeTab === 'registrations'
                ? 'border-brand-orange text-brand-orange'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Registrations
          </button>
          <button
            onClick={() => setActiveTab('enquiries')}
            className={`px-6 py-3 font-bold text-xs uppercase tracking-wider transition-all border-b-2 ${
              activeTab === 'enquiries'
                ? 'border-brand-orange text-brand-orange'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Enquiries
          </button>
        </div>

        {/* Content */}
        {activeTab === 'registrations' && (
          <div className="bg-brand-dark border border-white/5 rounded-lg overflow-hidden">
            {registrations.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No registrations yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-brand-black border-b border-white/10">
                    <tr>
                      <th className="text-left text-xs text-gray-400 uppercase tracking-wider p-4">Student</th>
                      <th className="text-left text-xs text-gray-400 uppercase tracking-wider p-4">Contact</th>
                      <th className="text-left text-xs text-gray-400 uppercase tracking-wider p-4">Sport</th>
                      <th className="text-left text-xs text-gray-400 uppercase tracking-wider p-4">Level</th>
                      <th className="text-left text-xs text-gray-400 uppercase tracking-wider p-4">Date</th>
                      <th className="text-right text-xs text-gray-400 uppercase tracking-wider p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((reg) => (
                      <tr key={reg.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <p className="text-white font-semibold text-sm">{reg.studentName}</p>
                          <p className="text-gray-500 text-xs">Parent: {reg.parentName}</p>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1 text-gray-300 text-xs mb-1">
                            <Phone className="w-3 h-3" /> {reg.mobile}
                          </div>
                          <div className="flex items-center gap-1 text-gray-300 text-xs">
                            <Mail className="w-3 h-3" /> {reg.email}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-2 py-1 rounded">
                            {reg.sport}
                          </span>
                        </td>
                        <td className="p-4 text-gray-300 text-sm">{reg.level}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-1 text-gray-400 text-xs">
                            <Calendar className="w-3 h-3" />
                            {new Date(reg.createdAt).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => deleteRegistration(reg.id)}
                            className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'enquiries' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {enquiries.length === 0 ? (
              <div className="col-span-2 bg-brand-dark border border-white/5 rounded-lg p-12 text-center">
                <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No enquiries yet.</p>
              </div>
            ) : (
              enquiries.map((enq) => (
                <div key={enq.id} className="bg-brand-dark border border-white/5 p-6 rounded-lg">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-white font-semibold">{enq.name}</h3>
                      <p className="text-gray-500 text-xs">{new Date(enq.createdAt).toLocaleString()}</p>
                    </div>
                    <button
                      onClick={() => deleteEnquiry(enq.id)}
                      className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Mail className="w-4 h-4 text-brand-orange" /> {enq.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Phone className="w-4 h-4 text-brand-orange" /> {enq.phone}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm border-t border-white/5 pt-4">
                    {enq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}