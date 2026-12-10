import { Award, GraduationCap, Scale, ShieldCheck, Mic, Gavel, Mail, FileCheck } from 'lucide-react';

const leaders = [
  {
    name: 'Abhi Kapuria, MD',
    title: 'CEO & Co-founder',
    specialty: 'Neurologist | Neurophysiology',
    photo: '/team_kapuria.jpg',
    email: 'abhi@apexmedlaw.com',
    description: 'Board-certified in general neurology and clinical neurophysiology/epilepsy. Residency and fellowship training at Duke University. Active clinical practice combined with extensive litigation consulting experience across hundreds of cases.',
    highlights: ['Duke University Trained', 'Double Board Certified', 'Deposition & Trial Veteran'],
  },
  {
    name: 'Ovi Inamullah, MD',
    title: 'CMO & Co-founder',
    specialty: 'Neurologist | Vascular Neurology',
    photo: '/team_inamullah.jpg',
    email: 'ovi@apexmedlaw.com',
    description: 'Double board-certified vascular neuro-hospitalist with extensive litigation experience. Duke University post-graduate training. Expert in acute neurological emergencies and clinical decision-making analysis.',
    highlights: ['Duke University Trained', 'Vascular Neurology', 'Neuro-Hospitalist'],
  },
];

const traits = [
  {
    icon: ShieldCheck,
    title: 'Hand-Selected for Quality',
    description: 'Every expert in our network is personally vetted by our Duke-trained leadership. We accept only the highest-caliber physicians — top-tier training, board certification, and a clean professional record.',
  },
  {
    icon: Mic,
    title: 'Polished Communicators',
    description: 'We screen for the ability to teach, persuade, and stay composed under cross-examination. Our experts translate complex medicine into clear, confident testimony a jury can follow.',
  },
  {
    icon: Gavel,
    title: 'Proven in Legal Review',
    description: 'Each expert brings substantive experience with medical-legal case reviews, depositions, and trial testimony — Daubert-tested and prepared for the toughest scrutiny.',
  },
  {
    icon: GraduationCap,
    title: 'Academically Rigorous',
    description: 'Every physician trained at top-tier residency and fellowship programs and is board certified in their practicing specialty.',
  },
  {
    icon: Award,
    title: 'Clinically Active',
    description: 'All experts maintain active patient care, ensuring current knowledge of evolving medical standards and real-world clinical decision-making.',
  },
  {
    icon: Scale,
    title: 'Trial Ready',
    description: 'Experienced in depositions, cross-examination, and courtroom testimony. Daubert-qualified and prepared to withstand the toughest scrutiny.',
  },
  {
    icon: FileCheck,
    title: 'Ethically Grounded',
    description: 'Every expert adheres to the AMA Code of Medical Ethics for expert testimony — objective, evidence-based opinions, free of advocacy for either side.',
    link: {
      href: 'https://code-medical-ethics.ama-assn.org/ethics-opinions/medical-testimony',
      label: 'Per the AMA Code of Medical Ethics on medical testimony',
    },
  },
];

export function ApexTeamSection() {
  return (
    <section id="team" className="relative w-full py-16 lg:py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="text-sm font-semibold text-electric uppercase tracking-widest">
            Founders & Leadership
          </span>
          <h2 className="text-display-lg font-bold text-navy mt-3 mb-4">
            Founded & Led by Duke-Trained, Double Board-Certified Physicians
          </h2>
          <p className="text-lg text-slate-600">
            ApexMedLaw was founded — and is run day-to-day — by Duke University-trained, double board-certified neurologists who still practice medicine and consult on litigation every week. Our leadership doesn't just manage experts; they are experts, and they personally vet every physician who joins the network.
          </p>
        </div>

        {/* Horizontal leader cards — photo beside bio */}
        <div className="space-y-6 lg:space-y-8 mb-10 lg:mb-12">
          {leaders.map((leader, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-6 lg:gap-8 bg-clinical rounded-2xl border border-slate-200 p-5 lg:p-6">
              {/* Photo — constrained to ~320px */}
              <div className="flex-shrink-0 w-32 sm:w-40 md:w-[280px] lg:w-[320px]">
                <div className="relative overflow-hidden rounded-xl">
                  <div className="aspect-[4/5]">
                    <img loading="lazy" decoding="async"
                      src={leader.photo}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div className="flex-grow flex flex-col justify-center">
                <p className="text-electric font-semibold text-sm mb-1">
                  {leader.title}
                </p>
                <h3 className="text-2xl font-bold text-navy mb-1">
                  {leader.name}
                </h3>
                <p className="text-slate-500 text-sm mb-2">
                  {leader.specialty}
                </p>
                <a
                  href={`mailto:${leader.email}`}
                  className="inline-flex items-center gap-2 text-sm text-electric hover:text-electric/80 font-medium mb-4"
                >
                  <Mail className="h-4 w-4" />
                  {leader.email}
                </a>
                <p className="text-slate-700 leading-relaxed mb-4">
                  {leader.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {leader.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-3 py-1 bg-electric/10 text-electric text-xs font-semibold rounded-full"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* How We Select Our Experts */}
        <div className="max-w-2xl mb-8">
          <span className="text-sm font-semibold text-electric uppercase tracking-widest">
            How We Select Our Experts
          </span>
          <h3 className="text-2xl lg:text-3xl font-bold text-navy mt-3 mb-3">
            A Carefully Curated Network — Not a Directory
          </h3>
          <p className="text-slate-600 leading-relaxed">
            We don't accept every physician who applies. Each expert is hand-selected by our Duke-trained leadership for elite credentials, courtroom-grade communication skills, and substantive experience with medical-legal reviews. The result is a small, deliberately curated bench of physicians who are equally credible in the clinic and on the witness stand.
          </p>
        </div>

        {/* Trait badges: compact */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3">
          {traits.map((trait, index) => {
            const Icon = trait.icon;
            return (
              <div
                key={index}
                title={trait.description}
                className="flex items-center gap-2 lg:gap-3 px-3 py-2.5 lg:p-4 bg-clinical rounded-xl border border-slate-200"
              >
                <div className="flex items-center justify-center h-8 w-8 shrink-0 rounded-lg bg-teal/10">
                  <Icon className="h-4 w-4 text-teal" />
                </div>
                <h4 className="font-semibold text-navy text-sm leading-tight">{trait.title}</h4>
              </div>
            );
          })}
        </div>
        <a
          href="https://code-medical-ethics.ama-assn.org/ethics-opinions/medical-testimony"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-xs text-teal underline hover:text-electric transition-colors"
        >
          Every expert follows the AMA Code of Medical Ethics on medical testimony
        </a>
      </div>
    </section>
  );
}
