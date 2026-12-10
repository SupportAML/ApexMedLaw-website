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
  'anesthesiology': { icon: Activity, accent: '#D97706' },
  'critical-care': { icon: Heart, accent: '#006872' },
  'emergency-medicine': { icon: Ambulance, accent: '#DC2626' },
  'epilepsy': { icon: Zap, accent: '#CA8A04' },
  'family-medicine': { icon: Users, accent: '#16A34A' },
  'gastroenterology': { icon: Utensils, accent: '#7C3AED' },
  'internal-medicine': { icon: Hospital, accent: '#0F766E' },
  'neurocritical-care': { icon: HeartPulse, accent: '#B91C1C' },
  'neuroimmunology': { icon: ShieldPlus, accent: '#7E22CE' },
  'neurology': { icon: Brain, accent: '#2563EB' },
  'neuromuscular-medicine': { icon: Cable, accent: '#0891B2' },
  'neurosurgery': { icon: Slice, accent: '#0E7490' },
  'orthopedic-surgery': { icon: Bone, accent: '#9A3412' },
  'pediatric-neurology': { icon: Baby, accent: '#DB2777' },
  'pharmacy': { icon: Pill, accent: '#BE185D' },
  'physical-medicine-rehabilitation': { icon: Accessibility, accent: '#059669' },
  'radiology': { icon: Scan, accent: '#4338CA' },
  'spine-surgery': { icon: Spline, accent: '#1D4ED8' },
  'stroke-vascular-neurology': { icon: Waves, accent: '#0369A1' },
  'urology': { icon: Droplet, accent: '#C2410C' },
  'wilderness-medicine': { icon: Mountain, accent: '#15803D' },
};

export function DivisionsSection() {
  return (
    <section id="divisions" className="relative w-full py-16 lg:py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-8 lg:mb-10">
          <span className="text-sm font-semibold text-electric uppercase tracking-widest">
            Specialties Covered
          </span>
          <h2 className="text-display-lg font-bold text-navy mt-3 mb-4">
            Specialized Expertise. One Standard of Excellence.
          </h2>
          <p className="text-lg text-slate-600">
            ApexMedLaw organizes its expert network across focused specialties, each led by clinicians who practice in that specialty daily. Click a specialty to see our experts.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 lg:gap-3">
          {divisions.map((division) => {
            const meta = divisionMeta[division.slug] || { icon: Stethoscope, accent: '#2563EB' };
            const Icon = meta.icon;
            return (
              <Link
                key={division.slug}
                to={`/divisions/${division.slug}`}
                title={division.tagline}
                className="group flex items-center gap-2 lg:gap-3 bg-clinical border border-slate-200 rounded-xl px-3 py-2.5 lg:px-4 lg:py-3 hover:border-slate-300 hover:shadow-md transition-all"
                style={{ borderLeft: `3px solid ${meta.accent}` }}
              >
                <Icon className="hidden sm:block h-4 w-4 shrink-0" style={{ color: meta.accent }} />
                <span className="flex-1 min-w-0 text-sm lg:text-base font-semibold text-navy leading-tight">
                  {division.name}
                </span>
                <ArrowRight size={14} className="shrink-0 text-slate-400 group-hover:text-navy transition-colors" />
              </Link>
            );
          })}
        </div>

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
