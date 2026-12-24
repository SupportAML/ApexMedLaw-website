import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { AttorneyInquiryForm } from '@/components/AttorneyInquiryForm';
import './MedicalExpertWitnessPage.css';
import './MissedStrokePage.css';

const EXPERTS = [
  { photo: '/team_inamullah.png', name: "Ovi Inamullah, MD", field: "Vascular neurology", question: "Was it a stroke, was it missed, and would treatment have changed the outcome?" },
  { photo: '/team_swanson.png', name: "Terrell Swanson, MD", field: "Emergency medicine", question: "Did triage and the emergency team act on the symptoms in time?" },
  { photo: '/team_weinstein.png', name: "Gene Weinstein, MD", field: "Neuroradiology", question: "What did the CT, CT angiogram or MRI show, and was it read correctly?" },
  { photo: '/team_baig.png', name: "Maarij Baig, DO", field: "Critical care", question: "Was the patient watched and treated properly after admission?" },
];

const CASES = [
  { title: "Sent home from the emergency room", detail: "Dizziness, headache, confusion or weakness put down to vertigo, migraine or intoxication." },
  { title: "Treatment given too late, or not at all", detail: "Clot-dissolving medicine or clot removal was possible, but nobody ordered it, or the transfer came too late." },
  { title: "A scan read as normal", detail: "A blocked artery or an early stroke was on the images and not in the report." },
  { title: "A stroke in the hospital", detail: "New symptoms after surgery or on the ward, and a slow response." },
  { title: "Warning signs ignored", detail: "A mini-stroke with no urgent work-up, followed by a full stroke." },
  { title: "A bleed on blood thinners", detail: "Bleeding in the brain, and a delay in finding it or reversing the medicine." },
];

const RECORDS = [
  "Ambulance report",
  "Emergency triage and nursing notes, with times",
  "The time the patient was last known to be well",
  "CT, CT angiogram and MRI images, not just the reports",
  "Medication record and stroke team notes",
  "Transfer request and acceptance times",
];

/** National landing page for attorneys with a missed or delayed stroke case. */
export function MissedStrokePage() {
  return (
    <div className="mew">
      <SEO
        title="Missed Stroke Expert Witnesses"
        description="Physician experts for missed and delayed stroke cases nationwide: vascular neurology, emergency medicine, neuroradiology and critical care."
        path="/missed-stroke-expert-witness"
      />
      <nav className="w">
        <Link to="/" aria-label="ApexMedLaw home"><img src="/logo.png" alt="ApexMedLaw" /></Link>
        <a className="btn" href="#inquiry">Submit a case</a>
      </nav>
      <header className="dark">
        <div className="w hero">
          <div>
            <h1>Missed stroke?<br />Get the right experts</h1>
            <p>A stroke case usually needs more than one specialty. Our national physician group covers the emergency room, the scan, the stroke team and the ICU. Within one business day, we reply with a named expert, a CV and a fee schedule.</p>
            <a className="btn" href="#inquiry">Submit a case</a>
          </div>
          <div className="faces four">
            {EXPERTS.map((e) => (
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
              {CASES.map((c) => (
                <div key={c.title}><h3>{c.title}</h3><p>{c.detail}</p></div>
              ))}
            </div>
          </div>
        </section>
        <section className="pale">
          <div className="w">
            <h2>Who answers which question</h2>
            {EXPERTS.map((e) => (
              <div className="row" key={e.field}><h3>{e.field}</h3><p>{e.question}</p></div>
            ))}
          </div>
        </section>
        <section>
          <div className="w">
            <h2>Records that matter most</h2>
            <ul className="list">{RECORDS.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </section>
        <section className="dark" id="inquiry">
          <div className="w two">
            <div>
              <h2>Tell us about the case</h2>
              <p className="lead">We work with plaintiff and defense counsel nationwide. Share the basics and any deadline, and please leave out patient names and records for now.</p>
            </div>
            <AttorneyInquiryForm source="missed-stroke-expert-witness" />
          </div>
        </section>
      </main>
    </div>
  );
}
