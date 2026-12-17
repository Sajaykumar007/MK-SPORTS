export interface SportInfo {
  id: string;
  name: string;
  image: string;
  desc: string;
  ages: string;
  schedule: string;
  focusAreas: string[];
}

export interface Coach {
  id: string;
  fullName: string;
  photo: string;
  sport: string;
  experience: string;
  qualification: string;
  achievements: string[];
  availability: string;
  locationId?: string;
}

export interface AcademyLocation {
  id: string;
  name: string;
  type: 'main' | 'branch';
  address: string;
  cityStateCountry: string;
  phone: string;
  email: string;
  whatsapp: string;
  timings: string;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
  sportsOffered: string[];
  notes?: string;
}

export type PartnerCategory =
  | 'Schools'
  | 'Colleges'
  | 'Sports Associations'
  | 'Sponsors'
  | 'Organizations';

export interface Partner {
  id: string;
  name: string;
  category: PartnerCategory;
  logoUrl: string;
  description: string;
  websiteUrl?: string;
}

export interface AcademyEnquiryRecord {
  id: string;
  source: 'academy-portal';
  name: string;
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  sport: string;
  location: string;
  preferredCoach: string;
  message: string;
  createdAt: string;
}

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  'Schools',
  'Colleges',
  'Sports Associations',
  'Sponsors',
  'Organizations',
];

/**
 * Real sports disciplines from the existing MK Sports Academy catalog.
 */
export const ACADEMY_SPORTS: SportInfo[] = [
  {
    id: 'cricket',
    name: 'Cricket',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop',
    desc: 'Master batting, bowling, and fielding with professional coaching.',
    ages: '8+ years',
    schedule: 'Mon, Wed, Fri - 5:00 PM to 7:00 PM',
    focusAreas: ['Batting Mechanics', 'Pace & Spin Bowling', 'Fielding & Match Tactics'],
  },
  {
    id: 'football',
    name: 'Football',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop',
    desc: 'Tactical training, fitness, and competitive match experience.',
    ages: '6+ years',
    schedule: 'Tue, Thu, Sat - 5:30 PM to 7:30 PM',
    focusAreas: ['Ball Control & Passing', 'Positional Play', 'Match Conditioning'],
  },
  {
    id: 'basketball',
    name: 'Basketball',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop',
    desc: 'Skill development, shooting mechanics, and team strategy.',
    ages: '10+ years',
    schedule: 'Mon, Wed, Fri - 6:00 PM to 8:00 PM',
    focusAreas: ['Shooting Form', 'Dribbling & Footwork', 'Team Offense & Defense'],
  },
  {
    id: 'badminton',
    name: 'Badminton',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop',
    desc: 'Footwork, smash techniques, and agility training.',
    ages: '7+ years',
    schedule: 'Tue, Thu, Sat - 4:00 PM to 6:00 PM',
    focusAreas: ['Court Footwork', 'Net Play & Smash', 'Singles & Doubles Strategy'],
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?q=80&w=800&auto=format&fit=crop',
    desc: 'Spiking, blocking, serving, and team coordination.',
    ages: '12+ years',
    schedule: 'Mon, Wed, Fri - 4:30 PM to 6:30 PM',
    focusAreas: ['Serving & Passing', 'Spiking & Blocking', 'Court Rotation'],
  },
  {
    id: 'athletics',
    name: 'Athletics',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=800&auto=format&fit=crop',
    desc: 'Sprint, endurance, jump, and throw events training.',
    ages: '8+ years',
    schedule: 'Daily - 6:00 AM to 8:00 AM',
    focusAreas: ['Sprint Technique', 'Endurance Building', 'Jump & Throw Events'],
  },
];

/**
 * Main Academy Location based strictly on existing project contact details.
 */
export const MAIN_ACADEMY_LOCATION: AcademyLocation = {
  id: 'coimbatore-main',
  name: 'MK Sports Academy — Coimbatore Main Centre',
  type: 'main',
  address: 'Coimbatore, Tamil Nadu, India',
  cityStateCountry: 'Coimbatore, Tamil Nadu, India',
  phone: '+91 98765 43210',
  email: 'info@mksports.in',
  whatsapp: 'https://wa.me/919876543210',
  timings: 'Morning: 6:00 AM – 8:00 AM | Evening: 4:00 PM – 8:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62704.64725470839!2d76.90!3d11.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCoimbatore!5e0!3m2!1sen!2sin!4v1234567890',
  mapDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Coimbatore,Tamil+Nadu,India',
  sportsOffered: ACADEMY_SPORTS.map((sport) => sport.name),
  notes: 'Full street address can be updated from the project contact configuration or Admin Dashboard.',
};

/**
 * Default coach, branch, and partner registries intentionally start empty
 * so no unverified names, companies, or branch addresses are fabricated.
 * Verified records added via src/data/academyData.ts or the Admin Dashboard
 * are loaded dynamically below.
 */
export const DEFAULT_COACHES: Coach[] = [];
export const DEFAULT_BRANCH_LOCATIONS: AcademyLocation[] = [];
export const DEFAULT_PARTNERS: Partner[] = [];

const STORAGE_KEYS = {
  coaches: 'mk_academy_coaches',
  branches: 'mk_academy_branches',
  partners: 'mk_academy_partners',
  enquiries: 'mk_enquiries',
} as const;

function readStorageArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function getCoaches(): Coach[] {
  const stored = readStorageArray<Coach>(STORAGE_KEYS.coaches);
  return [...DEFAULT_COACHES, ...stored];
}

export function saveStoredCoaches(coaches: Coach[]): void {
  localStorage.setItem(STORAGE_KEYS.coaches, JSON.stringify(coaches));
}

export function getLocations(): AcademyLocation[] {
  const storedBranches = readStorageArray<AcademyLocation>(STORAGE_KEYS.branches);
  return [MAIN_ACADEMY_LOCATION, ...DEFAULT_BRANCH_LOCATIONS, ...storedBranches];
}

export function getBranchLocations(): AcademyLocation[] {
  const storedBranches = readStorageArray<AcademyLocation>(STORAGE_KEYS.branches);
  return [...DEFAULT_BRANCH_LOCATIONS, ...storedBranches];
}

export function saveStoredBranches(branches: AcademyLocation[]): void {
  localStorage.setItem(STORAGE_KEYS.branches, JSON.stringify(branches));
}

export function getPartners(): Partner[] {
  const stored = readStorageArray<Partner>(STORAGE_KEYS.partners);
  return [...DEFAULT_PARTNERS, ...stored];
}

export function saveStoredPartners(partners: Partner[]): void {
  localStorage.setItem(STORAGE_KEYS.partners, JSON.stringify(partners));
}

export function getCoachCountBySport(coaches: Coach[]): Record<string, number> {
  return ACADEMY_SPORTS.reduce<Record<string, number>>((acc, sport) => {
    acc[sport.name] = coaches.filter(
      (coach) => coach.sport.toLowerCase() === sport.name.toLowerCase()
    ).length;
    return acc;
  }, {});
}

export async function submitAcademyEnquiry(
  input: Omit<AcademyEnquiryRecord, 'id' | 'source' | 'name' | 'createdAt'>
): Promise<AcademyEnquiryRecord> {
  const record: AcademyEnquiryRecord = {
    id: crypto.randomUUID(),
    source: 'academy-portal',
    name: `${input.studentName} (Parent: ${input.parentName})`,
    ...input,
    createdAt: new Date().toISOString(),
  };

  const apiUrl = import.meta.env.VITE_ENQUIRY_API_URL as string | undefined;
  if (apiUrl) {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (!response.ok) {
      throw new Error(`Enquiry submission failed (${response.status})`);
    }
  }

  const existing = readStorageArray<Record<string, unknown>>(STORAGE_KEYS.enquiries);
  existing.unshift(record as unknown as Record<string, unknown>);
  localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify(existing));

  return record;
}
