import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { LandingPageSchema } from '@/components/SEOSchemas';
import { AttorneyInquiryForm } from '@/components/AttorneyInquiryForm';
import type { CaseType } from '@/data/caseTypes';
import './MedicalExpertWitnessPage.css';
import './CaseTypePage.css';

/** National landing page for attorneys with one type of case, such as a missed stroke. */
export function CaseTypePage({ caseType }: { caseType: CaseType }) {
  return (
    <div className="mew">
      <SEO
        title={caseType.title}
        description={caseType.description}
        path={`/${caseType.slug}`}
      />
      <LandingPageSchema
        name={caseType.title}
        description={caseType.description}
        path={`/${caseType.slug}`}
      />
      <nav className="w">
        <Link to="/" aria-label="ApexMedLaw home"><img src="/logo.png" alt="ApexMedLaw" /></Link>
        <a className="btn" href="#inquiry">Submit a case</a>
      </nav>
      <header className="dark">
        <div className="w hero">
          <div>
            <h1>{caseType.heading}<br />Get the right experts</h1>
            <p>{caseType.intro}</p>
            <a className="btn" href="#inquiry">Submit a case</a>
          </div>
          <div className="faces four">
            {caseType.experts.map((e) => (
              <figure key={e.name}>
                <img src={e.photo} alt={e.name} />
                <figcaption><b>{e.name}</b>{e.field}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </header>
      <main>
        <section>
          <div className="w">
            <h2>Cases we review</h2>
            <div className="g3 gap">
              {caseType.cases.map((c) => (
                <div key={c.title}><h3>{c.title}</h3><p>{c.detail}</p></div>
              ))}
            </div>
          </div>
        </section>
        <section className="pale">
          <div className="w">
            <h2>Who answers which question</h2>
            {caseType.experts.map((e) => (
              <div className="row" key={e.field}><h3>{e.field}</h3><p>{e.question}</p></div>
            ))}
          </div>
        </section>
        <section>
          <div className="w">
            <h2>Records that matter most</h2>
            <ul className="list">{caseType.records.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </section>
        <section className="dark" id="inquiry">
          <div className="w two">
            <div>
              <h2>Tell us about the case</h2>
              <p className="lead">We work with plaintiff and defense counsel nationwide. Share the basics and any deadline, and please leave out patient names and records for now.</p>
            </div>
            <AttorneyInquiryForm key={caseType.slug} source={caseType.slug} />
          </div>
        </section>
      </main>
    </div>
  );
}
