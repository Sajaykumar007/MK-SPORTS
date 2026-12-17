import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  MessageSquare,
  LogOut,
  Trophy,
  Trash2,
  Mail,
  Phone,
  Calendar,
  Plus,
  MapPin,
  Handshake,
  UserCheck,
} from 'lucide-react';
import {
  ACADEMY_SPORTS,
  MAIN_ACADEMY_LOCATION,
  PARTNER_CATEGORIES,
  getBranchLocations,
  getCoaches,
  getPartners,
  saveStoredBranches,
  saveStoredCoaches,
  saveStoredPartners,
  type AcademyLocation,
  type Coach,
  type Partner,
  type PartnerCategory,
} from '../data/academyData';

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
  source?: string;
  studentName?: string;
  parentName?: string;
  sport?: string;
  location?: string;
  preferredCoach?: string;
};

type AdminTab = 'registrations' | 'enquiries' | 'coaches' | 'branches' | 'partners';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [registrations, setRegistrations] = useState<Registration[]>(() =>
    JSON.parse(localStorage.getItem('mk_registrations') || '[]')
  );
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() =>
    JSON.parse(localStorage.getItem('mk_enquiries') || '[]')
  );
  const [coaches, setCoaches] = useState<Coach[]>(() => getCoaches());
  const [branches, setBranches] = useState<AcademyLocation[]>(() => getBranchLocations());
  const [partners, setPartners] = useState<Partner[]>(() => getPartners());
  const navigate = useNavigate();

  // Coach form
  const [coachForm, setCoachForm] = useState({
    fullName: '',
    photo: '',
    sport: ACADEMY_SPORTS[0].name,
    experience: '',
    qualification: '',
    achievementsText: '',
    availability: '',
  });

  // Branch form
  const [branchForm, setBranchForm] = useState({
    name: '',
    address: '',
    phone: '',
    email: MAIN_ACADEMY_LOCATION.email,
    timings: MAIN_ACADEMY_LOCATION.timings,
    mapEmbedUrl: MAIN_ACADEMY_LOCATION.mapEmbedUrl,
  });

  // Partner form
  const [partnerForm, setPartnerForm] = useState<{
    name: string;
    category: PartnerCategory;
    logoUrl: string;
    description: string;
    websiteUrl: string;
  }>({
    name: '',
    category: 'Schools',
    logoUrl: '',
    description: '',
    websiteUrl: '',
  });

  useEffect(() => {
    const session = localStorage.getItem('mk_admin_session');
    if (!session) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('mk_admin_session');
    navigate('/admin/login');
  };

  const deleteRegistration = (id: string) => {
    if (confirm('Are you sure you want to delete this registration?')) {
      const updated = registrations.filter((r) => r.id !== id);
      localStorage.setItem('mk_registrations', JSON.stringify(updated));
      setRegistrations(updated);
    }
  };

  const deleteEnquiry = (id: string) => {
    if (confirm('Are you sure you want to delete this enquiry?')) {
      const updated = enquiries.filter((e) => e.id !== id);
      localStorage.setItem('mk_enquiries', JSON.stringify(updated));
      setEnquiries(updated);
    }
  };

  const handleAddCoach = (e: React.FormEvent) => {
    e.preventDefault();
    const newCoach: Coach = {
      id: crypto.randomUUID(),
      fullName: coachForm.fullName.trim(),
      photo: coachForm.photo.trim(),
      sport: coachForm.sport,
      experience: coachForm.experience.trim(),
      qualification: coachForm.qualification.trim(),
      achievements: coachForm.achievementsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      availability: coachForm.availability.trim(),
    };
    const updated = [...coaches, newCoach];
    saveStoredCoaches(updated);
    setCoaches(updated);
    setCoachForm({
      fullName: '',
      photo: '',
      sport: ACADEMY_SPORTS[0].name,
      experience: '',
      qualification: '',
      achievementsText: '',
      availability: '',
    });
  };

  const deleteCoach = (id: string) => {
    if (confirm('Remove this coach profile?')) {
      const updated = coaches.filter((c) => c.id !== id);
      saveStoredCoaches(updated);
      setCoaches(updated);
    }
  };

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    const newBranch: AcademyLocation = {
      id: crypto.randomUUID(),
      name: branchForm.name.trim(),
      type: 'branch',
      address: branchForm.address.trim(),
      cityStateCountry: branchForm.address.trim(),
      phone: branchForm.phone.trim(),
      email: branchForm.email.trim(),
      whatsapp: MAIN_ACADEMY_LOCATION.whatsapp,
      timings: branchForm.timings.trim(),
      mapEmbedUrl: branchForm.mapEmbedUrl.trim() || MAIN_ACADEMY_LOCATION.mapEmbedUrl,
      mapDirectionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branchForm.address.trim())}`,
      sportsOffered: ACADEMY_SPORTS.map((s) => s.name),
    };
    const updated = [...branches, newBranch];
    saveStoredBranches(updated);
    setBranches(updated);
    setBranchForm({
      name: '',
      address: '',
      phone: '',
      email: MAIN_ACADEMY_LOCATION.email,
      timings: MAIN_ACADEMY_LOCATION.timings,
      mapEmbedUrl: MAIN_ACADEMY_LOCATION.mapEmbedUrl,
    });
  };

  const deleteBranch = (id: string) => {
    if (confirm('Remove this branch location?')) {
      const updated = branches.filter((b) => b.id !== id);
      saveStoredBranches(updated);
      setBranches(updated);
    }
  };

  const handleAddPartner = (e: React.FormEvent) => {
    e.preventDefault();
    const newPartner: Partner = {
      id: crypto.randomUUID(),
      name: partnerForm.name.trim(),
      category: partnerForm.category,
      logoUrl: partnerForm.logoUrl.trim(),
      description: partnerForm.description.trim(),
      websiteUrl: partnerForm.websiteUrl.trim() || undefined,
    };
    const updated = [...partners, newPartner];
    saveStoredPartners(updated);
    setPartners(updated);
    setPartnerForm({
      name: '',
      category: 'Schools',
      logoUrl: '',
      description: '',
      websiteUrl: '',
    });
  };

  const deletePartner = (id: string) => {
    if (confirm('Remove this partner?')) {
      const updated = partners.filter((p) => p.id !== id);
      saveStoredPartners(updated);
      setPartners(updated);
    }
  };

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center">
              <Trophy className="w-7 h-7 text-brand-orange" />
            </div>
            <div>
              <h1 className="font-display text-3xl text-white">ADMIN DASHBOARD</h1>
              <p className="text-gray-400 text-sm">MK Sports and Organisations</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 glass-card hover:bg-red-500/20 text-white hover:text-red-400 px-5 py-2.5 rounded-lg font-semibold text-sm uppercase tracking-wider transition-all"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass-card animated-border p-6 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-orange/15 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Total Registrations</p>
                <p className="font-display text-3xl text-white">{registrations.length}</p>
              </div>
            </div>
          </div>
          <div className="glass-card animated-border p-6 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-gold/15 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-brand-gold" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Total Enquiries</p>
                <p className="font-display text-3xl text-white">{enquiries.length}</p>
              </div>
            </div>
          </div>
          <div className="glass-card animated-border p-6 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-neon/15 rounded-xl flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-brand-neon" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Academy Coaches</p>
                <p className="font-display text-3xl text-white">{coaches.length}</p>
              </div>
            </div>
          </div>
          <div className="glass-card animated-border p-6 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-blue/15 rounded-xl flex items-center justify-center">
                <Handshake className="w-6 h-6 text-brand-blue" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Partners & Branches</p>
                <p className="font-display text-3xl text-white">
                  {partners.length} / {branches.length + 1}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-white/10">
          {(
            [
              { id: 'registrations', label: 'Registrations' },
              { id: 'enquiries', label: 'Enquiries' },
              { id: 'coaches', label: `Academy Coaches (${coaches.length})` },
              { id: 'branches', label: `Branch Locations (${branches.length})` },
              { id: 'partners', label: `Partners (${partners.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 font-bold text-xs uppercase tracking-wider transition-all border-b-2 ${
                activeTab === tab.id
                  ? 'border-brand-orange text-brand-orange'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Registrations */}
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

        {/* Enquiries */}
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
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-white font-semibold">
                          {enq.studentName || enq.name}
                        </h3>
                        {enq.source === 'academy-portal' && (
                          <span className="bg-brand-orange/15 text-brand-orange text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                            Academy Portal
                          </span>
                        )}
                      </div>
                      {enq.parentName && (
                        <p className="text-gray-400 text-xs">Parent: {enq.parentName}</p>
                      )}
                      <p className="text-gray-500 text-xs">
                        {new Date(enq.createdAt).toLocaleString()}
                      </p>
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
                    {enq.sport && (
                      <div className="flex flex-wrap gap-2 pt-1 text-xs">
                        <span className="bg-brand-black border border-white/10 px-2.5 py-1 rounded text-brand-gold">
                          Sport: {enq.sport}
                        </span>
                        {enq.location && (
                          <span className="bg-brand-black border border-white/10 px-2.5 py-1 rounded text-gray-300">
                            Location: {enq.location}
                          </span>
                        )}
                        {enq.preferredCoach && (
                          <span className="bg-brand-black border border-white/10 px-2.5 py-1 rounded text-gray-300">
                            Coach: {enq.preferredCoach}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm border-t border-white/5 pt-4">
                    {enq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Academy Coaches Manager */}
        {activeTab === 'coaches' && (
          <div className="grid lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddCoach}
              className="lg:col-span-5 bg-brand-dark border border-white/10 rounded-lg p-6 space-y-4"
            >
              <h2 className="font-display text-2xl text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-brand-orange" /> ADD VERIFIED COACH
              </h2>
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={coachForm.fullName}
                onChange={(e) => setCoachForm({ ...coachForm, fullName: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <select
                value={coachForm.sport}
                onChange={(e) => setCoachForm({ ...coachForm, sport: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              >
                {ACADEMY_SPORTS.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                type="url"
                placeholder="Photo URL (optional)"
                value={coachForm.photo}
                onChange={(e) => setCoachForm({ ...coachForm, photo: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Experience (e.g. 8 Years) *"
                value={coachForm.experience}
                onChange={(e) => setCoachForm({ ...coachForm, experience: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Qualification (e.g. NIS Certified) *"
                value={coachForm.qualification}
                onChange={(e) => setCoachForm({ ...coachForm, qualification: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Training Availability (e.g. Mon-Sat, 5 PM - 7 PM) *"
                value={coachForm.availability}
                onChange={(e) => setCoachForm({ ...coachForm, availability: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <textarea
                rows={3}
                placeholder="Achievements (one per line)"
                value={coachForm.achievementsText}
                onChange={(e) => setCoachForm({ ...coachForm, achievementsText: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none resize-none"
              />
              <button
                type="submit"
                className="btn-shine w-full bg-brand-orange hover:bg-brand-orange-dark text-white py-3 rounded-sm font-bold text-xs uppercase tracking-wider"
              >
                Save Coach Profile
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {coaches.length === 0 ? (
                <div className="bg-brand-dark border border-white/10 rounded-lg p-10 text-center text-gray-400 text-sm">
                  No coach profiles added yet. Add verified coaches using the form to publish them
                  on the Academy Portal.
                </div>
              ) : (
                coaches.map((coach) => (
                  <div
                    key={coach.id}
                    className="bg-brand-dark border border-white/10 rounded-lg p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                        {coach.sport}
                      </span>
                      <h3 className="font-display text-2xl text-white">{coach.fullName}</h3>
                      <p className="text-gray-400 text-xs mt-1">
                        {coach.qualification} • {coach.experience}
                      </p>
                      <p className="text-gray-300 text-xs mt-1">
                        Availability: {coach.availability}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteCoach(coach.id)}
                      className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Branch Locations Manager */}
        {activeTab === 'branches' && (
          <div className="grid lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddBranch}
              className="lg:col-span-5 bg-brand-dark border border-white/10 rounded-lg p-6 space-y-4"
            >
              <h2 className="font-display text-2xl text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-orange" /> ADD BRANCH LOCATION
              </h2>
              <input
                type="text"
                required
                placeholder="Branch Name *"
                value={branchForm.name}
                onChange={(e) => setBranchForm({ ...branchForm, name: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <textarea
                rows={2}
                required
                placeholder="Complete Address *"
                value={branchForm.address}
                onChange={(e) => setBranchForm({ ...branchForm, address: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none resize-none"
              />
              <input
                type="tel"
                required
                placeholder="Contact Phone *"
                value={branchForm.phone}
                onChange={(e) => setBranchForm({ ...branchForm, phone: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Contact Email *"
                value={branchForm.email}
                onChange={(e) => setBranchForm({ ...branchForm, email: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Timings *"
                value={branchForm.timings}
                onChange={(e) => setBranchForm({ ...branchForm, timings: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <input
                type="url"
                placeholder="Google Maps Embed URL (optional)"
                value={branchForm.mapEmbedUrl}
                onChange={(e) => setBranchForm({ ...branchForm, mapEmbedUrl: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <button
                type="submit"
                className="btn-shine w-full bg-brand-orange hover:bg-brand-orange-dark text-white py-3 rounded-sm font-bold text-xs uppercase tracking-wider"
              >
                Save Branch Location
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {branches.length === 0 ? (
                <div className="bg-brand-dark border border-white/10 rounded-lg p-10 text-center text-gray-400 text-sm">
                  Only the Main Academy Location (Coimbatore) is currently active. Add verified
                  branch locations here when available.
                </div>
              ) : (
                branches.map((branch) => (
                  <div
                    key={branch.id}
                    className="bg-brand-dark border border-white/10 rounded-lg p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-display text-2xl text-white">{branch.name}</h3>
                      <p className="text-gray-400 text-xs mt-1">{branch.address}</p>
                      <p className="text-gray-300 text-xs mt-1">
                        {branch.phone} • {branch.email}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteBranch(branch.id)}
                      className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Partners Manager */}
        {activeTab === 'partners' && (
          <div className="grid lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddPartner}
              className="lg:col-span-5 bg-brand-dark border border-white/10 rounded-lg p-6 space-y-4"
            >
              <h2 className="font-display text-2xl text-white flex items-center gap-2">
                <Handshake className="w-5 h-5 text-brand-orange" /> ADD PARTNER / TIE-UP
              </h2>
              <input
                type="text"
                required
                placeholder="Organization / Partner Name *"
                value={partnerForm.name}
                onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <select
                value={partnerForm.category}
                onChange={(e) =>
                  setPartnerForm({ ...partnerForm, category: e.target.value as PartnerCategory })
                }
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              >
                {PARTNER_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="url"
                placeholder="Logo Image URL (optional)"
                value={partnerForm.logoUrl}
                onChange={(e) => setPartnerForm({ ...partnerForm, logoUrl: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Partner Description *"
                value={partnerForm.description}
                onChange={(e) => setPartnerForm({ ...partnerForm, description: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none resize-none"
              />
              <input
                type="url"
                placeholder="Website URL (optional)"
                value={partnerForm.websiteUrl}
                onChange={(e) => setPartnerForm({ ...partnerForm, websiteUrl: e.target.value })}
                className="w-full bg-brand-black border border-white/10 text-white px-4 py-2.5 rounded text-sm focus:border-brand-orange focus:outline-none"
              />
              <button
                type="submit"
                className="btn-shine w-full bg-brand-orange hover:bg-brand-orange-dark text-white py-3 rounded-sm font-bold text-xs uppercase tracking-wider"
              >
                Save Partner
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {partners.length === 0 ? (
                <div className="bg-brand-dark border border-white/10 rounded-lg p-10 text-center text-gray-400 text-sm">
                  No partners published yet. Add verified schools, colleges, sports associations, or
                  sponsors here.
                </div>
              ) : (
                partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="bg-brand-dark border border-white/10 rounded-lg p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                        {partner.category}
                      </span>
                      <h3 className="font-display text-2xl text-white">{partner.name}</h3>
                      <p className="text-gray-400 text-xs mt-1">{partner.description}</p>
                    </div>
                    <button
                      onClick={() => deletePartner(partner.id)}
                      className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
