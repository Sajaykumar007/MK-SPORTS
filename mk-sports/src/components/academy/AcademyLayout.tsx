import type { ReactNode } from 'react';
import AcademyNavbar from './AcademyNavbar';
import AcademyFooter from './AcademyFooter';
import WhatsAppButton from '../WhatsAppButton';

interface AcademyLayoutProps {
  children: ReactNode;
}

export default function AcademyLayout({ children }: AcademyLayoutProps) {
  return (
    <div className="min-h-screen text-white flex flex-col">
      <AcademyNavbar />
      <main className="flex-1 pt-20">{children}</main>
      <AcademyFooter />
      <WhatsAppButton />
    </div>
  );
}
