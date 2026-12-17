import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Filter, Users } from 'lucide-react';
import AcademyPageHero from '../../components/academy/AcademyPageHero';
import SportCard from '../../components/academy/SportCard';
import CoachCard from '../../components/academy/CoachCard';
import {
  ACADEMY_SPORTS,
  getCoachCountBySport,
  getCoaches,
} from '../../data/academyData';
import { ScrollReveal } from '../../components/MotionPrimitives';

export default function SportsAndCoaches() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawSport = searchParams.get('sport') || 'All';

  const validSportNames = ACADEMY_SPORTS.map((s) => s.name);
  const selectedSport = validSportNames.includes(rawSport) ? rawSport : 'All';

  const coaches = getCoaches();
  const coachCountBySport = useMemo(() => getCoachCountBySport(coaches), [coaches]);

  const filteredSports = useMemo(
    () =>
      selectedSport === 'All'
        ? ACADEMY_SPORTS
        : ACADEMY_SPORTS.filter((sport) => sport.name === selectedSport),
    [selectedSport]
  );

  const filteredCoaches = useMemo(
    () =>
      selectedSport === 'All'
        ? coaches
        : coaches.filter((coach) => coach.sport.toLowerCase() === selectedSport.toLowerCase()),
    [coaches, selectedSport]
  );

  const handleFilterChange = (sportName: string) => {
    if (sportName === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ sport: sportName });
    }
  };

  return (
    <div>
      <AcademyPageHero
        badge="Training Disciplines & Coaching Staff"
        title="SPORTS &"
        highlight="COACHES"
        subtitle="Filter by sport to view program schedules, coach counts, and verified coaching profiles."
        backgroundImage="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Sports Filter Bar */}
      <section className="py-6 bg-brand-navy/85 border-b border-white/10 sticky top-20 z-30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
              <Filter className="w-4 h-4 text-brand-orange" />
              Filter by Sport:
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleFilterChange('All')}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                  selectedSport === 'All'
                    ? 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white shadow-glow-orange'
                    : 'glass-card border border-white/10 text-gray-300 hover:border-brand-blue/50 hover:text-white'
                }`}
              >
                All Sports
                <span className="px-1.5 py-0.5 rounded bg-black/40 text-[10px]">
                  {coaches.length}
                </span>
              </button>

              {ACADEMY_SPORTS.map((sport) => (
                <button
                  key={sport.id}
                  type="button"
                  onClick={() => handleFilterChange(sport.name)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                    selectedSport === sport.name
                      ? 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white shadow-glow-orange'
                      : 'glass-card border border-white/10 text-gray-300 hover:border-brand-blue/50 hover:text-white'
                  }`}
                >
                  {sport.name}
                  <span className="px-1.5 py-0.5 rounded bg-black/40 text-[10px]">
                    {coachCountBySport[sport.name] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sports Disciplines Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-brand-neon text-xs font-bold uppercase tracking-[0.22em] block mb-2">
                Available Disciplines
              </span>
              <h2 className="font-display text-4xl text-white">
                {selectedSport === 'All'
                  ? 'ALL ACADEMY SPORTS'
                  : `${selectedSport.toUpperCase()} TRAINING`}
              </h2>
            </div>
            <p className="text-sm text-gray-400">
              Showing <span className="text-white font-semibold">{filteredSports.length}</span>{' '}
              {filteredSports.length === 1 ? 'sport' : 'sports'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSports.map((sport, index) => (
              <ScrollReveal key={sport.id} delay={index * 0.05}>
                <SportCard
                  sport={sport}
                  coachCount={coachCountBySport[sport.name] ?? 0}
                  onSelectSport={handleFilterChange}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-2">
                Coaching Faculty
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white">
                COACH <span className="text-gradient">PROFILES</span>
              </h2>
              <p className="text-gray-300 mt-2">
                {selectedSport === 'All'
                  ? `Total coaches listed across all sports: ${coaches.length}`
                  : `Coaches listed for ${selectedSport}: ${filteredCoaches.length}`}
              </p>
            </div>

            {selectedSport !== 'All' && (
              <button
                type="button"
                onClick={() => handleFilterChange('All')}
                className="text-xs font-bold uppercase tracking-wider text-brand-blue hover:text-brand-orange transition-colors w-fit"
              >
                Show All Sports
              </button>
            )}
          </div>

          {filteredCoaches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCoaches.map((coach) => (
                <CoachCard key={coach.id} coach={coach} />
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="glass-card animated-border rounded-xl p-10 text-center max-w-3xl mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center mx-auto mb-5">
                  <Users className="w-8 h-8 text-brand-orange" />
                </div>
                <h3 className="font-display text-3xl text-white mb-3">
                  {selectedSport === 'All'
                    ? 'NO COACH PROFILES PUBLISHED YET'
                    : `NO ${selectedSport.toUpperCase()} COACHES PUBLISHED YET`}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  We only display verified academy coach profiles. Once coach details are added by
                  the administration, individual cards showing photo, qualification, experience,
                  achievements, and training availability will appear here automatically.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to={
                      selectedSport === 'All'
                        ? '/academies/enquiry'
                        : `/academies/enquiry?sport=${encodeURIComponent(selectedSport)}`
                    }
                    className="btn-shine bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2"
                  >
                    Enquire About {selectedSport === 'All' ? 'Coaching' : selectedSport}{' '}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/admin/login"
                    className="glass-card border border-white/15 hover:border-brand-blue text-gray-200 hover:text-brand-blue px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Admin Coach Manager
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </div>
  );
}
