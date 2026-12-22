import { Link } from 'react-router-dom';
import { divisions } from '@/data/divisions';
import {
  ArrowRight,
  Stethoscope,
  Heart,
  Utensils,
  Activity,
  Brain,
  Baby,
  Bone,
  Hospital,
  Scan,
  Accessibility,
  Slice,
  Spline,
  Pill,
  Ambulance,
  Zap,
  Waves,
  Mountain,
  ShieldPlus,
  HeartPulse,
  Users,
  Cable,
  Droplet,
} from 'lucide-react';

const divisionMeta: Record<string, { icon: typeof Stethoscope; accent: string }> = {
  'anesthesiology': { icon: Activity, accent: '#0E5A5F' },
  'critical-care': { icon: Heart, accent: '#0E5A5F' },
  'emergency-medicine': { icon: Ambulance, accent: '#0E5A5F' },
  'epilepsy': { icon: Zap, accent: '#0E5A5F' },
  'family-medicine': { icon: Users, accent: '#0E5A5F' },
  'gastroenterology': { icon: Utensils, accent: '#0E5A5F' },
  'internal-medicine': { icon: Hospital, accent: '#0E5A5F' },
  'neurocritical-care': { icon: HeartPulse, accent: '#0E5A5F' },
  'neuroimmunology': { icon: ShieldPlus, accent: '#0E5A5F' },
  'neurology': { icon: Brain, accent: '#0E5A5F' },
  'neuromuscular-medicine': { icon: Cable, accent: '#0E5A5F' },
  'neurosurgery': { icon: Slice, accent: '#0E5A5F' },
  'orthopedic-surgery': { icon: Bone, accent: '#0E5A5F' },
  'pediatric-neurology': { icon: Baby, accent: '#0E5A5F' },
  'pharmacy': { icon: Pill, accent: '#0E5A5F' },
  'physical-medicine-rehabilitation': { icon: Accessibility, accent: '#0E5A5F' },
  'radiology': { icon: Scan, accent: '#0E5A5F' },
  'spine-surgery': { icon: Spline, accent: '#0E5A5F' },
  'stroke-vascular-neurology': { icon: Waves, accent: '#0E5A5F' },
  'urology': { icon: Droplet, accent: '#0E5A5F' },
  'wilderness-medicine': { icon: Mountain, accent: '#0E5A5F' },
};

export function DivisionsSection() {
  return (
    <section id="divisions" className="relative w-full py-16 lg:py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-8 lg:mb-10">
          <span className="text-sm font-medium text-brass">
            Specialties Covered
          </span>
          <h2 className="text-display-lg font-medium text-navy mt-3 mb-4">
            Specialized Expertise. One Standard of Excellence.
          </h2>
          <p className="text-lg text-slate-600">
            ApexMedLaw organizes its expert network across focused specialties, each led by clinicians who practice in that specialty daily. Click a specialty to see our experts.
          </p>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 border-t border-border">
          {divisions.map((division) => {
            const meta = divisionMeta[division.slug] || { icon: Stethoscope, accent: '#0E5A5F' };
            const Icon = meta.icon;
            return (
              <li key={division.slug} className="border-b border-border">
                <Link
                  to={`/divisions/${division.slug}`}
                  title={division.tagline}
                  className="group flex items-center gap-3 py-3.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-electric/70" />
                  <span className="flex-1 min-w-0 text-base font-medium text-navy leading-tight group-hover:text-electric transition-colors">
                    {division.name}
                  </span>
                  <ArrowRight size={14} className="shrink-0 text-slate-400 group-hover:text-electric transition-colors" />
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-sm text-slate-600 text-center">
          Need a different specialty?{' '}
          <button
            type="button"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-semibold text-electric hover:underline"
          >
            Contact our team
          </button>{' '}
          and we will find the right expert.
        </p>
      </div>
    </section>
  );
}
