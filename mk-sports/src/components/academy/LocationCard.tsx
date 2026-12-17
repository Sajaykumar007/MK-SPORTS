import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { AcademyLocation } from '../../data/academyData';

interface LocationCardProps {
  location: AcademyLocation;
  showMap?: boolean;
}

export default function LocationCard({ location, showMap = true }: LocationCardProps) {
  return (
    <article className="glass-card animated-border rounded-xl overflow-hidden">
      <div className={`grid ${showMap ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
        <div className="p-8 md:p-10 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className={`px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                  location.type === 'main'
                    ? 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white'
                    : 'bg-brand-blue/15 text-brand-blue border border-brand-blue/30'
                }`}
              >
                {location.type === 'main' ? 'Main Academy Centre' : 'Branch Centre'}
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl text-white mb-6 tracking-wide">
              {location.name}
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Address</p>
                  <p className="text-gray-200 text-sm">{location.address}</p>
                  {location.notes && <p className="text-xs text-gray-500 mt-1">{location.notes}</p>}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Phone</p>
                  <a
                    href={`tel:${location.phone.replace(/\s+/g, '')}`}
                    className="text-gray-200 hover:text-brand-blue text-sm transition-colors"
                  >
                    {location.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Email</p>
                  <a
                    href={`mailto:${location.email}`}
                    className="text-gray-200 hover:text-brand-gold text-sm transition-colors"
                  >
                    {location.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-neon shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">
                    Training Hours
                  </p>
                  <p className="text-gray-200 text-sm">{location.timings}</p>
                </div>
              </div>
            </div>

            {location.sportsOffered.length > 0 && (
              <div className="mb-8">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2.5">
                  Sports Available
                </p>
                <div className="flex flex-wrap gap-2">
                  {location.sportsOffered.map((sport) => (
                    <span
                      key={sport}
                      className="text-xs bg-brand-black/60 border border-white/10 text-gray-200 px-3 py-1 rounded-md"
                    >
                      {sport}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
            <Link
              to={`/academies/enquiry?location=${encodeURIComponent(location.name)}`}
              className="btn-shine inline-flex items-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-5 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
            >
              Enquire for This Location <ArrowRight className="w-4 h-4" />
            </Link>

            {location.whatsapp && (
              <a
                href={location.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-neon/10 hover:bg-brand-neon/20 border border-brand-neon/35 text-brand-neon px-4 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            )}

            {location.mapDirectionsUrl && (
              <a
                href={location.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 glass-card border border-white/15 hover:border-brand-blue text-gray-200 hover:text-brand-blue px-4 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Open Map <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {showMap && (
          <div className="min-h-[320px] lg:min-h-full bg-brand-black/70 border-t lg:border-t-0 lg:border-l border-white/10">
            <iframe
              src={location.mapEmbedUrl}
              width="100%"
              height="100%"
              className="w-full h-full min-h-[320px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Google Map - ${location.name}`}
            />
          </div>
        )}
      </div>
    </article>
  );
}
