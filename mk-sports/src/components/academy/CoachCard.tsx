import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, Clock, GraduationCap, User } from 'lucide-react';
import type { Coach } from '../../data/academyData';

interface CoachCardProps {
  coach: Coach;
}

export default function CoachCard({ coach }: CoachCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="card-hover glass-card animated-border rounded-xl overflow-hidden flex flex-col">
      <div className="relative h-64 bg-brand-navy overflow-hidden">
        {coach.photo && !imgError ? (
          <img
            src={coach.photo}
            alt={coach.fullName}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-navy to-brand-black">
            <User className="w-20 h-20 text-gray-500" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
        <span className="absolute top-4 left-4 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-lg">
          {coach.sport}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display text-3xl text-white tracking-wide mb-1">{coach.fullName}</h3>
        <p className="text-brand-blue text-xs font-semibold uppercase tracking-widest mb-4">
          {coach.sport} Specialist
        </p>

        <div className="space-y-3 text-sm mb-5">
          <div className="flex items-start gap-2.5 text-gray-300">
            <Briefcase className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-500 block">Experience</span>
              <span>{coach.experience}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-gray-300">
            <GraduationCap className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-500 block">Qualification</span>
              <span>{coach.qualification}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-gray-300">
            <Clock className="w-4 h-4 text-brand-neon shrink-0 mt-0.5" />
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-500 block">
                Training Availability
              </span>
              <span>{coach.availability}</span>
            </div>
          </div>
        </div>

        {coach.achievements.length > 0 && (
          <div className="bg-brand-black/60 border border-white/10 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="w-4 h-4" />
              Achievements
            </div>
            <ul className="space-y-1.5">
              {coach.achievements.map((item, idx) => (
                <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link
          to={`/academies/enquiry?sport=${encodeURIComponent(coach.sport)}&coach=${encodeURIComponent(coach.fullName)}`}
          className="btn-shine mt-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-5 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
        >
          Enquire About Training <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
