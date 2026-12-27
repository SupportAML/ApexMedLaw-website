import { Link } from 'react-router-dom';
import { divisions } from '@/data/divisions';

const founders = [
  { name: 'Abhi Kapuria, MD', field: 'Neurology and epilepsy', photo: '/team_kapuria.jpg' },
  { name: 'Ovi Inamullah, MD', field: 'Vascular neurology', photo: '/team_inamullah.jpg' },
];

const sentenceCase = (name: string) => name.charAt(0) + name.slice(1).toLowerCase();

const scrollToContact = () => {
  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
};

export function ApexHeroSection() {
  return (
    <section
      className="relative z-10 grid w-full bg-white pt-20 lg:min-h-screen lg:grid-cols-[46fr_54fr] lg:pt-24"
      style={{ fontFamily: '"Schibsted Grotesk", Arial, sans-serif' }}
    >
      <div className="flex min-w-0 flex-col bg-navy px-6 pt-10 text-white lg:px-14 lg:pt-14">
        <h1
          className="mb-5 text-balance text-[2.375rem] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl xl:text-[3.75rem]"
          style={{ fontFamily: 'inherit' }}
        >
          Physician experts for your case, in {divisions.length} specialties
        </h1>
        <p className="mb-7 max-w-[34em] text-lg leading-normal text-slate-300">
          We work with attorneys nationwide. Two practicing, Duke-trained neurologists choose every
          expert, and both consult on litigation themselves.
        </p>
        <button
          type="button"
          onClick={scrollToContact}
          className="self-start rounded-[6px] bg-electric px-6 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Submit a case inquiry
        </button>

        <div className="mt-auto grid grid-cols-2 gap-4 pt-10 sm:gap-6">
          {founders.map((founder) => (
            <div key={founder.name} className="flex min-w-0 flex-col justify-end">
              <p className="mb-3 text-[0.9375rem] leading-snug text-slate-300">
                <span className="block text-base font-semibold text-white sm:text-lg">
                  {founder.name}
                </span>
                {founder.field}
              </p>
              <img
                src={founder.photo}
                alt={founder.name}
                className="h-48 w-full object-cover sm:h-[270px]"
                style={{ objectPosition: 'center 15%' }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0 px-6 py-10 text-navy lg:px-14 lg:py-12">
        <h2
          className="mb-1.5 text-[1.75rem] font-bold leading-tight tracking-[-0.015em] text-navy lg:text-[2rem]"
          style={{ fontFamily: 'inherit' }}
        >
          What is your case about?
        </h2>
        <p className="mb-5 text-lg text-slate-600">Choose a specialty to see the experts.</p>
        <ul className="sm:columns-2 sm:gap-11">
          {divisions.map((division) => (
            <li key={division.slug} className="break-inside-avoid border-t border-slate-300">
              <Link
                to={`/divisions/${division.slug}`}
                className="block py-2.5 text-lg font-medium leading-snug transition-colors hover:text-electric focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric xl:text-xl xl:leading-snug"
              >
                {sentenceCase(division.name)}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-lg">
          Something else?{' '}
          <button
            type="button"
            onClick={scrollToContact}
            className="text-left font-semibold text-electric hover:underline"
          >
            Tell us and we'll find the expert
          </button>
        </p>
      </div>
    </section>
  );
}
