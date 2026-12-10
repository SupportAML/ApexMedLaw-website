import { ArrowRight, CheckCircle, FileSearch, ShieldCheck } from 'lucide-react';

const DASHLAW_URL = 'https://dashlaw.app/';

interface DashLawPromoProps {
  /**
   * "feature" = prominent homepage section right under the hero;
   * "strip" = slim one-line bar laid over the bottom of the homepage hero;
   * "band" = full-width homepage section; "card" = compact card inside an article.
   */
  variant?: 'feature' | 'strip' | 'band' | 'card';
  className?: string;
  /** utm_source value, e.g. "apexmedlaw" or "nlc". */
  source: string;
  /** utm_content value, e.g. "home" or "blog". */
  placement: string;
}

/**
 * Promotes DashLaw, the record-review tool from our team. External link opens in
 * a new tab and carries UTM tags so DashLaw can see which site sent the visit.
 */
export function DashLawPromo({ variant = 'band', source, placement, className = '' }: DashLawPromoProps) {
  const href = `${DASHLAW_URL}?utm_source=${source}&utm_medium=referral&utm_campaign=site_promo&utm_content=${placement}`;

  const body = (
    <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
      <div className="hidden md:flex shrink-0 w-14 h-14 rounded-2xl bg-electric/10 items-center justify-center">
        <FileSearch size={28} className="text-electric" />
      </div>
      <div className="flex-1 space-y-2">
        <p className="text-xs font-semibold tracking-widest uppercase text-electric">New from our team · DashLaw</p>
        <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
          Know the record better than opposing counsel.
        </h2>
        <p className="text-slate-600 max-w-2xl">
          DashLaw turns medical records into organized, page-cited case notes for attorneys,
          expert witnesses and nurse consultants. Free to start, no credit card needed.
        </p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="shrink-0 inline-flex items-center justify-center gap-2 bg-electric hover:bg-electric/90 text-white font-medium px-7 py-4 rounded-full transition-all hover:-translate-y-0.5 hover:shadow-lg"
      >
        Try DashLaw free
        <ArrowRight size={18} />
      </a>
    </div>
  );

  if (variant === 'feature') {
    const points = [
      'Every AI answer is cited to the source page',
      'Chronologies, deposition prep and clean PDF or Word exports',
      'HIPAA compliant, with a BAA available',
    ];
    const notes = [
      { page: 'p. 14', tag: 'ED visit', text: 'CT head negative; neuro exam nonfocal at triage' },
      { page: 'p. 22', tag: 'Neurology', text: 'Left arm weakness first documented 03:40' },
      { page: 'p. 31', tag: 'Imaging', text: 'MRI: acute right MCA infarct' },
    ];
    return (
      <section aria-label="DashLaw" className={`relative w-full bg-navy text-white overflow-hidden ${className}`}>
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-electric/20 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-electric/20 text-electric text-xs font-semibold tracking-widest uppercase">
              <FileSearch size={14} /> New from our team
            </span>
            <h2 className="mt-4 font-display text-3xl lg:text-5xl font-bold leading-tight">
              Meet DashLaw. Know the record better than opposing counsel.
            </h2>
            <p className="mt-4 text-white/80 text-base lg:text-lg max-w-xl">
              A medical record review tool from our team, built for trial lawyers, paralegals,
              expert witnesses and legal nurse consultants.
            </p>
            <ul className="mt-5 space-y-2">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm lg:text-base text-white/90">
                  <CheckCircle size={18} className="mt-0.5 shrink-0 text-electric" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 bg-electric hover:bg-electric/90 text-white font-semibold px-7 py-4 rounded-full transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                Try DashLaw free
                <ArrowRight size={18} />
              </a>
              <span className="text-sm text-white/60">Free plan, no credit card needed.</span>
            </div>
          </div>
          <div className="hidden md:block" aria-hidden="true">
            <div className="bg-white text-slate-800 rounded-2xl shadow-2xl overflow-hidden max-w-lg ml-auto">
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 bg-slate-50">
                <span className="text-sm font-semibold">Case notes</span>
                <span className="inline-flex items-center gap-1 text-xs text-electric font-medium">
                  <ShieldCheck size={14} /> HIPAA
                </span>
              </div>
              <div className="p-5 space-y-3">
                {notes.map((note) => (
                  <div key={note.page} className="flex gap-3 p-3 rounded-xl border border-slate-200">
                    <span className="shrink-0 h-fit px-2 py-1 rounded-md bg-electric/10 text-electric text-xs font-bold">{note.page}</span>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">{note.tag}</span>
                      <span className="block text-sm">{note.text}</span>
                    </div>
                  </div>
                ))}
                <div className="p-3 rounded-xl bg-navy text-white text-sm">
                  <span className="block text-xs text-electric font-semibold mb-1">Ask DashLaw</span>
                  When was weakness first charted? <span className="text-white/70">03:40, see p. 22.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'strip') {
    return (
      <aside aria-label="DashLaw" className={`w-full bg-navy text-white ${className}`}>
        <a
          href={href}
          target="_blank"
          rel="noopener"
          className="group flex items-center justify-center gap-3 px-4 py-3 text-sm lg:text-base"
        >
          <FileSearch size={18} className="hidden sm:block shrink-0 text-electric" />
          <span className="text-center">
            <span className="font-semibold">New from our team: DashLaw.</span>{' '}
            <span className="text-white/80">
              <span className="hidden sm:inline">Turn medical records into page-cited case notes. </span>
              Free to start.
            </span>
          </span>
          <span className="shrink-0 inline-flex items-center gap-1 font-semibold text-electric group-hover:text-white transition-colors whitespace-nowrap">
            Try it free <ArrowRight size={16} />
          </span>
        </a>
      </aside>
    );
  }

  if (variant === 'card') {
    return (
      <aside aria-label="DashLaw" className="mt-12 bg-white border border-clinical-200 rounded-2xl p-6 lg:p-8">
        {body}
      </aside>
    );
  }

  return (
    <section aria-label="DashLaw" className="relative w-full py-14 lg:py-16 px-6 lg:px-12 bg-clinical">
      <div className="max-w-6xl mx-auto bg-white border border-clinical-200 rounded-3xl p-8 lg:p-12 shadow-sm">
        {body}
      </div>
    </section>
  );
}
