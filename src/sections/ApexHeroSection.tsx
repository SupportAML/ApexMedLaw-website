import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, FileText, Zap, FileCheck } from 'lucide-react';
import { gsap } from 'gsap';

const steps = [
  { icon: FileText, label: 'Step 1 — Share your case details', value: 'Submit Case' },
  { icon: Zap, label: 'Step 2 — Matched with the right expert', value: '< 24 Hours' },
  { icon: FileCheck, label: 'Step 3 — Records reviewed and opinion provided in a timely fashion, with a full report if needed', value: 'Expert Review' },
];

export function ApexHeroSection() {
  const statsRef = useRef<HTMLDivElement>(null);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!statsRef.current) return;
    // One calm entrance for the three steps; nothing else on the page animates in.
    gsap.fromTo(
      statsRef.current.querySelectorAll('.step-card'),
      { opacity: 0 },
      { opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power1.out', delay: 0.1 }
    );
  }, []);

  return (
    <section className="relative w-full hero-canvas-bg overflow-hidden z-10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-7">
            <h1 className="display-heading text-display-xl text-white text-balance">
              {'Physician-Led Medical-Legal'}
              <br />
              {'Consulting'}
            </h1>

            <p className="text-lg text-white/75 leading-relaxed max-w-xl">
              <span className="text-white font-medium">Founded and led by Duke-trained, double board-certified physicians.</span> Every expert in our network is hand-selected for top-tier credentials, courtroom-ready communication, and proven experience with legal reviews and testimony.
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-1">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-white hover:bg-white/90 text-navy font-medium px-7 h-12 rounded-md flex items-center gap-2"
              >
                Submit a Case Inquiry
                <ArrowRight size={18} />
              </Button>
              <span className="text-sm text-white/60">Available Nationwide</span>
            </div>
          </div>

          {/* How it works: ruled list, no boxes */}
          <div ref={statsRef} className="lg:col-span-5 border-t border-white/25">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="step-card flex items-start gap-4 py-5 border-b border-white/25 opacity-0">
                  <Icon className="h-5 w-5 mt-1.5 text-brass-light shrink-0" />
                  <div>
                    <div className="font-display text-2xl text-white">{step.value}</div>
                    <div className="text-sm text-white/65 mt-1 leading-snug">{step.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
