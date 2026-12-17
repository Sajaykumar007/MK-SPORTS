import PageHero from '../PageHero';

interface AcademyPageHeroProps {
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  backgroundImage?: string;
}

export default function AcademyPageHero({
  badge,
  title,
  highlight,
  subtitle,
  backgroundImage = 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop',
}: AcademyPageHeroProps) {
  return (
    <PageHero
      badge={badge}
      title={title}
      highlight={highlight}
      subtitle={subtitle}
      backgroundImage={backgroundImage}
      compact
    />
  );
}
