import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import AcademyPageHero from '../../components/academy/AcademyPageHero';
import {
  ACADEMY_SPORTS,
  MAIN_ACADEMY_LOCATION,
  getCoaches,
  getLocations,
  submitAcademyEnquiry,
} from '../../data/academyData';
import { ScrollReveal } from '../../components/MotionPrimitives';

interface FormState {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  sport: string;
  location: string;
  preferredCoach: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export default function AcademyEnquiry() {
  const [searchParams] = useSearchParams();
  const locations = useMemo(() => getLocations(), []);
  const coaches = useMemo(() => getCoaches(), []);

  const initialSport = searchParams.get('sport') || '';
  const initialLocation = searchParams.get('location') || MAIN_ACADEMY_LOCATION.name;
  const initialCoach = searchParams.get('coach') || '';

  const [formData, setFormData] = useState<FormState>({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    sport: ACADEMY_SPORTS.some((s) => s.name === initialSport) ? initialSport : '',
    location: locations.some((l) => l.name === initialLocation)
      ? initialLocation
      : MAIN_ACADEMY_LOCATION.name,
    preferredCoach: coaches.some((c) => c.fullName === initialCoach) ? initialCoach : '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRecordId, setSubmittedRecordId] = useState<string | null>(null);

  const availableCoaches = useMemo(() => {
    if (!formData.sport) return coaches;
    return coaches.filter(
      (coach) => coach.sport.toLowerCase() === formData.sport.toLowerCase()
    );
  }, [coaches, formData.sport]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (data.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student full name (at least 2 characters).';
    }
    if (data.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian name.';
    }

    const digitsOnly = data.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10 to 15 digit phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.sport) {
      nextErrors.sport = 'Please select a sport.';
    }
    if (!data.location) {
      nextErrors.location = 'Please select an academy location.';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }

    return nextErrors;
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'sport' && prev.preferredCoach) {
        const coachMatchesSport = coaches.some(
          (c) =>
            c.fullName === prev.preferredCoach &&
            (!value || c.sport.toLowerCase() === String(value).toLowerCase())
        );
        if (!coachMatchesSport) {
          updated.preferredCoach = '';
        }
      }
      return updated;
    });

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const saved = await submitAcademyEnquiry({
        studentName: formData.studentName.trim(),
        parentName: formData.parentName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        sport: formData.sport,
        location: formData.location,
        preferredCoach: formData.preferredCoach || 'Any Available Coach',
        message: formData.message.trim(),
      });

      setSubmittedRecordId(saved.id);
      setErrors({});
      setFormData({
        studentName: '',
        parentName: '',
        phone: '',
        email: '',
        sport: '',
        location: MAIN_ACADEMY_LOCATION.name,
        preferredCoach: '',
        message: '',
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to submit enquiry right now. Please check browser storage or try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass = (hasError?: boolean) =>
    `w-full bg-brand-black/70 border text-white px-4 py-3 rounded-lg focus:outline-none transition-all ${
      hasError
        ? 'border-red-500 focus:border-red-400'
        : 'border-white/15 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40'
    }`;

  return (
    <div>
      <AcademyPageHero
        badge="Admissions & Enquiries"
        title="ACADEMY"
        highlight="ENQUIRY"
        subtitle="Connect with our coaching desk for trial sessions, batch timings, locations, and admissions."
        backgroundImage="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Academy Desk Details */}
            <aside className="lg:col-span-5 space-y-6">
              <ScrollReveal>
                <div className="glass-card animated-border rounded-xl p-8">
                  <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-2">
                    Direct Assistance
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
                    ACADEMY ADMISSIONS DESK
                  </h2>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    Submit the enquiry form to register interest for a student. Every enquiry is
                    logged directly in the MK Sports Admin Portal for follow-up by our coordinators.
                  </p>

                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-orange/15 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-brand-orange" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Main Centre</p>
                        <p className="text-white text-sm font-medium">
                          {MAIN_ACADEMY_LOCATION.name}
                        </p>
                        <p className="text-gray-400 text-xs">{MAIN_ACADEMY_LOCATION.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-blue/15 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-brand-blue" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
                        <a
                          href={`tel:${MAIN_ACADEMY_LOCATION.phone.replace(/\s+/g, '')}`}
                          className="text-white hover:text-brand-blue text-sm font-medium transition-colors"
                        >
                          {MAIN_ACADEMY_LOCATION.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-gold/15 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-brand-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                        <a
                          href={`mailto:${MAIN_ACADEMY_LOCATION.email}`}
                          className="text-white hover:text-brand-gold text-sm font-medium transition-colors"
                        >
                          {MAIN_ACADEMY_LOCATION.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-neon/15 flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5 text-brand-neon" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">WhatsApp</p>
                        <a
                          href={MAIN_ACADEMY_LOCATION.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-neon hover:underline text-sm font-medium transition-colors"
                        >
                          Chat with Academy Desk
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div className="glass-card rounded-xl p-6">
                  <h3 className="font-display text-2xl text-white mb-2">TRAINING TIMINGS</h3>
                  <p className="text-gray-300 text-sm mb-4">{MAIN_ACADEMY_LOCATION.timings}</p>
                  <Link
                    to="/academies/sports-coaches"
                    className="text-xs font-bold uppercase tracking-wider text-brand-blue hover:text-brand-orange transition-colors"
                  >
                    Check Individual Sport Schedules →
                  </Link>
                </div>
              </ScrollReveal>
            </aside>

            {/* Enquiry Form */}
            <ScrollReveal delay={0.08} className="lg:col-span-7">
              <div className="glass-card animated-border rounded-xl p-8 md:p-10">
                <h2 className="font-display text-3xl sm:text-4xl text-white mb-2">
                  STUDENT ENQUIRY <span className="text-gradient">FORM</span>
                </h2>
                <p className="text-gray-400 text-sm mb-8">
                  Fields marked with <span className="text-brand-orange">*</span> are required.
                </p>

                {submittedRecordId && (
                  <div
                    role="status"
                    className="bg-brand-neon/10 border border-brand-neon/30 text-brand-neon p-5 rounded-xl mb-8 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-brand-neon shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white mb-1">
                        Enquiry submitted successfully!
                      </p>
                      <p className="text-sm text-gray-200">
                        Reference ID: <span className="font-mono text-xs">{submittedRecordId}</span>.
                        Our academy coordinator will contact you shortly.
                      </p>
                    </div>
                  </div>
                )}

                {submitError && (
                  <div
                    role="alert"
                    className="bg-red-500/10 border border-red-500/30 text-red-300 p-4 rounded-xl mb-8 flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-sm">{submitError}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="academy-student-name"
                        className="block text-xs text-gray-300 uppercase tracking-wider mb-2"
                      >
                        Student Name *
                      </label>
                      <input
                        id="academy-student-name"
                        type="text"
                        value={formData.studentName}
                        onChange={(e) => updateField('studentName', e.target.value)}
                        placeholder="Enter student full name"
                        aria-invalid={Boolean(errors.studentName)}
                        className={inputBaseClass(Boolean(errors.studentName))}
                      />
                      {errors.studentName && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.studentName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="academy-parent-name"
                        className="block text-xs text-gray-300 uppercase tracking-wider mb-2"
                      >
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="academy-parent-name"
                        type="text"
                        value={formData.parentName}
                        onChange={(e) => updateField('parentName', e.target.value)}
                        placeholder="Enter parent or guardian name"
                        aria-invalid={Boolean(errors.parentName)}
                        className={inputBaseClass(Boolean(errors.parentName))}
                      />
                      {errors.parentName && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.parentName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="academy-phone"
                        className="block text-xs text-gray-300 uppercase tracking-wider mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="academy-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        className={inputBaseClass(Boolean(errors.phone))}
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1.5">{errors.phone}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="academy-email"
                        className="block text-xs text-gray-300 uppercase tracking-wider mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="academy-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={inputBaseClass(Boolean(errors.email))}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="academy-sport"
                        className="block text-xs text-gray-300 uppercase tracking-wider mb-2"
                      >
                        Select Sport *
                      </label>
                      <select
                        id="academy-sport"
                        value={formData.sport}
                        onChange={(e) => updateField('sport', e.target.value)}
                        aria-invalid={Boolean(errors.sport)}
                        className={inputBaseClass(Boolean(errors.sport))}
                      >
                        <option value="">Choose a sport</option>
                        {ACADEMY_SPORTS.map((sport) => (
                          <option key={sport.id} value={sport.name}>
                            {sport.name} ({sport.ages})
                          </option>
                        ))}
                      </select>
                      {errors.sport && <p className="text-red-400 text-xs mt-1.5">{errors.sport}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="academy-location"
                        className="block text-xs text-gray-300 uppercase tracking-wider mb-2"
                      >
                        Select Academy Location *
                      </label>
                      <select
                        id="academy-location"
                        value={formData.location}
                        onChange={(e) => updateField('location', e.target.value)}
                        aria-invalid={Boolean(errors.location)}
                        className={inputBaseClass(Boolean(errors.location))}
                      >
                        <option value="">Choose a location</option>
                        {locations.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                      {errors.location && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="academy-coach"
                      className="block text-xs text-gray-300 uppercase tracking-wider mb-2"
                    >
                      Select Preferred Coach (Optional)
                    </label>
                    <select
                      id="academy-coach"
                      value={formData.preferredCoach}
                      onChange={(e) => updateField('preferredCoach', e.target.value)}
                      className={inputBaseClass(false)}
                    >
                      <option value="">Any Available Coach (No Preference)</option>
                      {availableCoaches.map((coach) => (
                        <option key={coach.id} value={coach.fullName}>
                          {coach.fullName} — {coach.sport} ({coach.experience})
                        </option>
                      ))}
                    </select>
                    {availableCoaches.length === 0 && (
                      <p className="text-xs text-gray-500 mt-1.5">
                        Specific coach assignment will be confirmed by our academy coordinator.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="academy-message"
                      className="block text-xs text-gray-300 uppercase tracking-wider mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="academy-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Share student age, current experience level, preferred batch timing, or questions..."
                      aria-invalid={Boolean(errors.message)}
                      className={`${inputBaseClass(Boolean(errors.message))} resize-none`}
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-shine w-full bg-gradient-to-r from-brand-orange to-brand-orange-dark disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-lg font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
