import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import AcademyPageHero from '../../components/academy/AcademyPageHero';
import LocationCard from '../../components/academy/LocationCard';
import {
  MAIN_ACADEMY_LOCATION,
  getBranchLocations,
} from '../../data/academyData';
import { ScrollReveal } from '../../components/MotionPrimitives';

export default function AcademyLocations() {
  const branches = getBranchLocations();

  return (
    <div>
      <AcademyPageHero
        badge="Campuses & Training Centres"
        title="ACADEMY"
        highlight="LOCATIONS"
        subtitle="Visit our main training centre in Coimbatore or explore available branch locations."
        backgroundImage="https://images.unsplash.com/photo-1526976668912-1a811878dd37?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Main Academy Location */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10">
            <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-2">
              Headquarters
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white">
              MAIN ACADEMY <span className="text-gradient">LOCATION</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <LocationCard location={MAIN_ACADEMY_LOCATION} showMap />
          </ScrollReveal>
        </div>
      </section>

      {/* Branch Locations */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-brand-neon text-xs font-bold uppercase tracking-[0.22em] block mb-2">
                Regional Network
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white">
                BRANCH <span className="text-gradient-electric">LOCATIONS</span>
              </h2>
            </div>
            <p className="text-sm text-gray-400">
              {branches.length} {branches.length === 1 ? 'Branch' : 'Branches'} Listed
            </p>
          </div>

          {branches.length > 0 ? (
            <div className="space-y-8">
              {branches.map((branch) => (
                <LocationCard key={branch.id} location={branch} showMap />
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="glass-card animated-border rounded-xl p-10 text-center max-w-3xl mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center mx-auto mb-5">
                  <Building2 className="w-8 h-8 text-brand-orange" />
                </div>
                <h3 className="font-display text-3xl text-white mb-3">
                  NO ADDITIONAL BRANCH LOCATIONS LISTED
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  All academy training programs currently operate through our Coimbatore Main
                  Centre. Verified branch locations added by administration will appear here with
                  full address and map details.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/academies/enquiry"
                    className="btn-shine bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2"
                  >
                    Enquire About Training <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/admin/login"
                    className="glass-card border border-white/15 hover:border-brand-blue text-gray-200 hover:text-brand-blue px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Admin Location Manager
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
