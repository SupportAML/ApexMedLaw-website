import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';
import { SPECIALTIES } from '@/data/physicians';
import { CASE_TYPES } from '@/data/caseTypes';

const divisions = SPECIALTIES.map((s) => ({ name: s.name, slug: s.slug }));

const quickLinks = [
  { name: 'Divisions', href: '/#divisions' },
  { name: 'Services', href: '/#services' },
  { name: 'Our Team', href: '/#team' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/#contact' },
];

const caseTypes = [
  { name: 'Any Medical Case', path: '/medical-expert-witness' },
  ...CASE_TYPES.map((c) => ({ name: c.name, path: `/${c.slug}` })),
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" aria-label="ApexMedLaw home" className="inline-block">
              <img loading="lazy" decoding="async"
                src="/logo.png"
                alt="ApexMedLaw"
                className="h-20 w-auto object-contain bg-white rounded-md p-3"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Physician-led medical-legal consulting. Board-certified experts delivering authoritative case reviews and testimony nationwide.
            </p>
            <div className="space-y-2 pt-2">
              <a
                href="tel:9193077949"
                className="flex items-center gap-2 text-white/70 hover:text-electric text-sm transition-colors"
              >
                <Phone size={14} />
                (919) 307-7949
              </a>
              <a
                href="mailto:support@apexmedlaw.com"
                className="flex items-center gap-2 text-white/70 hover:text-electric text-sm transition-colors"
              >
                <Mail size={14} />
                support@apexmedlaw.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white/40 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white/40 mt-10 mb-4">
              Case Types
            </h4>
            <ul className="space-y-2.5">
              {caseTypes.map((type) => (
                <li key={type.path}>
                  <Link to={type.path} className="text-white/70 hover:text-white text-sm transition-colors">
                    {type.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white/40 mb-4">
              Specialties
            </h4>
            <ul className="space-y-2.5">
              {divisions.map((div) => (
                <li key={div.slug}>
                  <Link
                    to={`/divisions/${div.slug}`}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {div.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Social */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white/40 mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/terms" className="text-white/70 hover:text-white text-sm transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-white/70 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy#medical-records" className="text-white/70 hover:text-white text-sm transition-colors">
                  Medical Records &amp; HIPAA
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © 2026 ApexMedLaw. All Rights Reserved.
          </p>
          <p className="text-white/30 text-xs">
            Medical-Legal Expert Witness Consulting
          </p>
        </div>
      </div>
    </footer>
  );
}
