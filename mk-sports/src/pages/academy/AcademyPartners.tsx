import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  GraduationCap,
  Handshake,
  School,
  Trophy,
} from 'lucide-react';
import AcademyPageHero from '../../components/academy/AcademyPageHero';
import PartnerCard from '../../components/academy/PartnerCard';
import {
  PARTNER_CATEGORIES,
  getPartners,
  type PartnerCategory,
} from '../../data/academyData';
import { ScrollReveal } from '../../components/MotionPrimitives';

const categoryMeta: Record<PartnerCategory, { icon: typeof School; summary: string }> = {
  Schools: {
    icon: School,
    summary: 'Campus grassroots coaching, physical education support, and inter-school tournaments.',
  },
  Colleges: {
    icon: GraduationCap,
    summary: 'Collegiate team preparation, athletic conditioning, and university championship tie-ups.',
  },
  'Sports Associations': {
    icon: Trophy,
    summary: 'Affiliation and tournament collaboration with district and state sports bodies.',
  },
  Sponsors: {
    icon: Award,
    summary: 'Equipment, kit, nutrition, and scholarship sponsors supporting emerging athletes.',
  },
  Organizations: {
    icon: Building2,
    summary: 'Community clubs, academies, and corporate wellness partners promoting active sports.',
  },
};

export default function AcademyPartners() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PartnerCategory>('All');
  const partners = getPartners();

  const filteredPartners = useMemo(
    () =>
      selectedCategory === 'All'
        ? partners
        : partners.filter((partner) => partner.category === selectedCategory),
    [partners, selectedCategory]
  );

  return (
    <div>
      <AcademyPageHero
        badge="Collaborations & Institutional Network"
        title="PARTNERS &"
        highlight="TIE-UPS"
        subtitle="Connecting schools, colleges, sports associations, sponsors, and organizations with MK Sports Academy."
        backgroundImage="https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Category Filter */}
      <section className="py-6 bg-brand-navy/80 border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === 'All'
                  ? 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white shadow-glow-orange'
                  : 'glass-card border border-white/10 text-gray-300 hover:border-brand-blue/50 hover:text-white'
              }`}
            >
              All Categories ({partners.length})
            </button>

            {PARTNER_CATEGORIES.map((category) => {
              const count = partners.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white shadow-glow-orange'
                      : 'glass-card border border-white/10 text-gray-300 hover:border-brand-blue/50 hover:text-white'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Directory */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPartners.length > 0 ? (
            <>
              <div className="mb-10">
                <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-2">
                  Official Partners
                </span>
                <h2 className="font-display text-4xl sm:text-5xl text-white">
                  {selectedCategory === 'All'
                    ? 'OUR PARTNER NETWORK'
                    : `${selectedCategory.toUpperCase()} PARTNERS`}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {filteredPartners.map((partner) => (
                  <PartnerCard key={partner.id} partner={partner} />
                ))}
              </div>
            </>
          ) : (
            <ScrollReveal>
              <div className="glass-card animated-border rounded-xl p-10 text-center max-w-3xl mx-auto mb-16">
                <div className="w-16 h-16 rounded-2xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center mx-auto mb-5">
                  <Handshake className="w-8 h-8 text-brand-orange" />
                </div>
                <h2 className="font-display text-3xl text-white mb-3">
                  {selectedCategory === 'All'
                    ? 'OFFICIAL PARTNER DIRECTORY READY'
                    : `NO ${selectedCategory.toUpperCase()} LISTED YET`}
                </h2>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  Verified partner logos and descriptions will appear here once added by the academy
                  team. Interested schools, colleges, associations, and sponsors can reach out
                  directly through our enquiry portal.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/academies/enquiry"
                    className="btn-shine bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2"
                  >
                    Partner With Us <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/admin/login"
                    className="glass-card border border-white/15 hover:border-brand-blue text-gray-200 hover:text-brand-blue px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Admin Partner Manager
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Partnership Categories Overview */}
          <div>
            <ScrollReveal className="text-center mb-12">
              <span className="text-brand-neon text-xs font-bold uppercase tracking-[0.22em] block mb-2">
                Tie-Up Programs
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white">
                PARTNERSHIP <span className="text-gradient">CATEGORIES</span>
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {PARTNER_CATEGORIES.map((category, idx) => {
                const MetaIcon = categoryMeta[category].icon;
                return (
                  <ScrollReveal key={category} delay={idx * 0.06}>
                    <div className="card-hover glass-card animated-border rounded-xl p-6 text-center flex flex-col items-center h-full">
                      <div className="w-12 h-12 rounded-xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center mb-4">
                        <MetaIcon className="w-6 h-6 text-brand-orange" />
                      </div>
                      <h3 className="font-display text-xl text-white mb-2">{category}</h3>
                      <p className="text-gray-300 text-xs leading-relaxed">
                        {categoryMeta[category].summary}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
