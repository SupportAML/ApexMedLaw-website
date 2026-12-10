import { useEffect, lazy, Suspense } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Navigation } from '@/components/Navigation';
import { SEO, OrganizationSchema } from '@/components/SEO';
import { FAQSchema } from '@/components/SEOSchemas';
import { faqs } from '@/sections/faqData';
import { ApexHeroSection } from '@/sections/ApexHeroSection';
import { ApexTeamSection } from '@/sections/ApexTeamSection';
import { DivisionsSection } from '@/sections/DivisionsSection';
import { ApexServicesSection } from '@/sections/ApexServicesSection';
import { DashLawPromo } from '@/components/DashLawPromo';

// Lazy-load below-fold sections
const ByTheNumbersSection = lazy(() => import('@/sections/ByTheNumbersSection').then(m => ({ default: m.ByTheNumbersSection })));
const ApexApproachSection = lazy(() => import('@/sections/ApexApproachSection').then(m => ({ default: m.ApexApproachSection })));
const FAQSection = lazy(() => import('@/sections/FAQSection').then(m => ({ default: m.FAQSection })));
const ContactSection = lazy(() => import('@/sections/ContactSection').then(m => ({ default: m.ContactSection })));

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function SectionFallback() {
  return <div className="w-full py-20" />;
}

export function HomePage() {
  useEffect(() => {
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <>
    <SEO
      title="Medical Expert Witness Services for Attorneys"
      description="ApexMedLaw connects attorneys with Duke-trained, board-certified physician expert witnesses across 20+ specialties — neurology, critical care, gastroenterology, pain medicine, and more. Nationwide coverage, courtroom-ready testimony, and case review within 24 hours."
      path="/"
    />
    <OrganizationSchema />
    <FAQSchema faqs={faqs} />
    <Navigation />
    <main className="relative">
      <ApexHeroSection />
      <DashLawPromo variant="feature" source="apexmedlaw" placement="home_feature" className="z-20" />
      <ApexTeamSection />
      <DivisionsSection />
      <ApexServicesSection />
      <Suspense fallback={<SectionFallback />}>
        <ByTheNumbersSection />
        <ApexApproachSection />
        <FAQSection />
        <ContactSection />
      </Suspense>
    </main>
    </>
  );
}
