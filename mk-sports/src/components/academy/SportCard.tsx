import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Users } from 'lucide-react';
import type { SportInfo } from '../../data/academyData';

interface SportCardProps {
  sport: SportInfo;
  coachCount: number;
  onSelectSport?: (sportName: string) => void;
}

export default function SportCard({ sport, coachCount, onSelectSport }: SportCardProps) {
  return (
    <article className="card-hover glass-card animated-border group rounded-xl overflow-hidden flex flex-col">
      <div className="relative h-52 overflow-hidden">
        <img
          src={sport.image}
          alt={sport.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/30 to-transparent" />
        <div className="absolute top-4 right-4 glass-card border border-brand-blue/40 px-3 py-1 rounded-full flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-brand-blue" />
          <span className="text-xs font-semibold text-white">
            {coachCount} {coachCount === 1 ? 'Coach' : 'Coaches'}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="font-display text-3xl text-white group-hover:text-brand-orange transition-colors">
            {sport.name}
          </h3>
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold bg-brand-gold/15 border border-brand-gold/30 px-2.5 py-1 rounded-md">
            {sport.ages}
          </span>
        </div>

        <p className="text-gray-300 text-sm mb-4 leading-relaxed">{sport.desc}</p>

        <ul className="space-y-1.5 mb-5">
          {sport.focusAreas.map((area) => (
            <li key={area} className="flex items-center gap-2 text-xs text-gray-300">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-neon shrink-0" />
              {area}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4 border-t border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Calendar className="w-4 h-4 text-brand-blue shrink-0" />
            <span>{sport.schedule}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {onSelectSport ? (
              <button
                type="button"
                onClick={() => onSelectSport(sport.name)}
                className="flex-1 text-center glass-card border border-white/15 hover:border-brand-blue text-gray-200 hover:text-brand-blue px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Filter Coaches
              </button>
            ) : (
              <Link
                to={`/academies/sports-coaches?sport=${encodeURIComponent(sport.name)}`}
                className="flex-1 text-center glass-card border border-white/15 hover:border-brand-blue text-gray-200 hover:text-brand-blue px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
              >
                View Details
              </Link>
            )}

            <Link
              to={`/academies/enquiry?sport=${encodeURIComponent(sport.name)}`}
              className="btn-shine flex-1 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
            >
              Enquire <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
