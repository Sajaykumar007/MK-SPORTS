import { useState } from 'react';
import { Building2, ExternalLink } from 'lucide-react';
import type { Partner } from '../../data/academyData';

interface PartnerCardProps {
  partner: Partner;
}

export default function PartnerCard({ partner }: PartnerCardProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <article className="card-hover glass-card animated-border rounded-xl p-6 flex flex-col">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="h-16 w-28 bg-white/95 rounded-lg p-2 flex items-center justify-center overflow-hidden shrink-0">
          {partner.logoUrl && !logoError ? (
            <img
              src={partner.logoUrl}
              alt={`${partner.name} logo`}
              onError={() => setLogoError(true)}
              className="max-h-full max-w-full object-contain"
              loading="lazy"
            />
          ) : (
            <Building2 className="w-8 h-8 text-brand-black" />
          )}
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-brand-blue/15 text-brand-blue border border-brand-blue/30">
          {partner.category}
        </span>
      </div>

      <h3 className="font-display text-2xl text-white mb-2 tracking-wide">{partner.name}</h3>
      <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-4">{partner.description}</p>

      {partner.websiteUrl && (
        <a
          href={partner.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-gold hover:text-brand-orange transition-colors mt-auto pt-3 border-t border-white/10"
        >
          Visit Partner <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
    </article>
  );
}
