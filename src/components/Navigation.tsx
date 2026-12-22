import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const navLinks = [
  { label: 'Team', href: '#team' },
  { label: 'Specialties', href: '#divisions' },
  { label: 'Services', href: '#services' },
  { label: 'Our Experts', href: '/experts', isRoute: true },
  { label: 'Blog', href: '/blog', isRoute: true },
  { label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    if (location.pathname !== '/') {
      navigate('/' + href);
      return;
    }

    const element = document.querySelector(href);
    if (!element) return;

    const allTriggers = ScrollTrigger.getAll();
    const snapTriggers = allTriggers.filter(st => st.vars.snap);
    snapTriggers.forEach(st => st.kill());

    const elementPosition = element.getBoundingClientRect().top + window.scrollY;

    gsap.to(window, {
      duration: 1,
      scrollTo: { y: elementPosition, offsetY: 80 },
      ease: 'power2.inOut',
      onComplete: () => {
        ScrollTrigger.refresh();
      }
    });
  };

  const [open, setOpen] = useState(false);
  const go = (link: (typeof navLinks)[number]) => {
    setOpen(false);
    if (!('isRoute' in link && link.isRoute)) scrollToSection(link.href);
  };
  const linkCls = 'text-sm font-medium text-foreground/80 hover:text-electric transition-colors whitespace-nowrap';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-background border-b transition-colors ${
        isScrolled ? 'border-border' : 'border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" aria-label="ApexMedLaw home" className="flex items-center shrink-0" onClick={() => setOpen(false)}>
            <img src="/logo.png" alt="ApexMedLaw" className="h-10 lg:h-12 w-auto object-contain" />
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) =>
              'isRoute' in link && link.isRoute ? (
                <Link key={link.label} to={link.href} className={linkCls}>{link.label}</Link>
              ) : (
                <button key={link.label} onClick={() => go(link)} className={linkCls}>{link.label}</button>
              )
            )}
            <Button
              onClick={() => scrollToSection('#contact')}
              className="bg-electric hover:bg-electric/90 text-white font-medium px-5 h-10 text-sm rounded-md"
            >
              Request a consult
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden -mr-2 p-2 text-foreground"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-border bg-background">
          <div className="px-6 py-3 flex flex-col">
            {navLinks.map((link) =>
              'isRoute' in link && link.isRoute ? (
                <Link key={link.label} to={link.href} onClick={() => setOpen(false)} className="py-3.5 text-base font-medium text-foreground border-b border-border">
                  {link.label}
                </Link>
              ) : (
                <button key={link.label} onClick={() => go(link)} className="py-3.5 text-left text-base font-medium text-foreground border-b border-border">
                  {link.label}
                </button>
              )
            )}
            <Button onClick={() => { setOpen(false); scrollToSection('#contact'); }} className="my-4 bg-electric text-white h-11 rounded-md">
              Request a consult
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
