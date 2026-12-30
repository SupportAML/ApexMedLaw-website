import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { LandingPageSchema } from '@/components/SEOSchemas';
import { AttorneyInquiryForm } from '@/components/AttorneyInquiryForm';
import { physicians } from '@/data/physicians';
import './MedicalExpertWitnessPage.css';

const DOCTORS = [
  { photo: '/team_elakil.png', name: "Ahmad Elakil, MD", field: "Neurosurgery" },
  { photo: '/team_jain.jpg', name: "Nickul Jain, MD", field: "Spine surgery" },
  { photo: '/team_swanson.png', name: "Terrell Swanson, MD", field: "Emergency medicine" },
  { photo: '/team_chervu.png', name: "Arun Chervu, MD", field: "Vascular surgery" },
  { photo: '/team_kapuria.png', name: "Abhi Kapuria, MD", field: "Neurology and epilepsy" },
  { photo: '/team_baig.png', name: "Maarij Baig, DO", field: "Critical care" },
  { photo: '/team_ankur_shah.jpg', name: "Ankur Shah, MD", field: "Urology" },
  { photo: '/team_ivy.png', name: "Autumn Ivy, MD, PhD", field: "Pediatric neurology" },
  { photo: '/team_shenoy.png', name: "Abhishek Shenoy, MD", field: "Gastroenterology" },
  { photo: '/team_ciammaichella.png', name: "Ellia Ciammaichella, DO", field: "Rehabilitation medicine" },
  { photo: '/team_weinstein.png', name: "Gene Weinstein, MD", field: "Neuroradiology" },
  { photo: '/team_newmark.png', name: "Jordan Newmark, MD", field: "Anesthesiology and pain" },
];

const SPECIALTIES = [
  { title: "Brain and nerves", items: ["Neurology", "Stroke", "Epilepsy", "Neuroimmunology", "Neuromuscular medicine", "Pediatric neurology", "Neurocritical care"] },
  { title: "Surgery", items: ["Neurosurgery", "Orthopedic spine surgery", "Vascular surgery", "Urology"] },
  { title: "Hospital and primary care", items: ["Internal medicine", "Critical care", "Emergency medicine", "Family medicine", "Gastroenterology", "Clinical pharmacy"] },
  { title: "Pain, imaging and recovery", items: ["Anesthesiology and pain medicine", "Radiology and neuroradiology", "Physical medicine and rehabilitation", "Interventional spine", "Spinal cord injury"] },
];

const CASES = [
  { title: "Missed or delayed stroke", fields: "Stroke neurology, emergency medicine, neuroradiology" },
  { title: "Brain injury and concussion", fields: "Neurology, neuroradiology, rehabilitation medicine" },
  { title: "Spine and spinal cord injury", fields: "Spine surgery, neurosurgery, rehabilitation medicine" },
  { title: "Sepsis and ICU care", fields: "Critical care, internal medicine, clinical pharmacy" },
  { title: "Surgical complications", fields: "Neurosurgery, spine, vascular surgery, urology" },
  { title: "Medication and opioid harm", fields: "Pain medicine, clinical pharmacy, internal medicine" },
];

const PAGE = {
  title: 'Medical Expert Witnesses for Attorneys',
  description: 'A national physician group for malpractice and injury cases. Get a named expert in the right specialty, a CV and a fee schedule within one business day.',
  path: '/medical-expert-witness',
};

/** National landing page for attorneys looking for a medical expert witness. */
export function MedicalExpertWitnessPage() {
  return (
    <div className="mew">
      <SEO {...PAGE} />
      <LandingPageSchema name={PAGE.title} description={PAGE.description} path={PAGE.path} />
      <nav className="w">
        <Link to="/" aria-label="ApexMedLaw home"><img src="/logo.png" alt="ApexMedLaw" /></Link>
        <a className="btn" href="#inquiry">Submit a case</a>
      </nav>
      <header className="dark">
        <div className="w hero">
          <div>
            <h1>The right medical expert for your case, anywhere in the country</h1>
            <p>ApexMedLaw is a national physician group for malpractice and injury cases. Tell us what happened. Within one business day, we reply with a named expert in the right specialty, a CV and a fee schedule.</p>
            <a className="btn" href="#inquiry">Submit a case</a>
          </div>
          <div className="faces">
            {DOCTORS.map((d) => (
              <figure key={d.name}>
                <img src={d.photo} alt={d.name} />
                <figcaption><b>{d.name}</b>{d.field}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </header>
      <main>
        <section>
          <div className="w">
            <h2>{physicians.length} experts, from the emergency room to the operating room</h2>
            <div className="g4">
              {SPECIALTIES.map((group) => (
                <div key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pale"><div className="w"><h2>What a case review includes</h2><div className="g3">
        <div><h3>A clear timeline</h3><p>What happened, when, and where the records show it, including notes, imaging and test results.</p></div>
        <div><h3>A physician&apos;s opinion</h3><p>Whether the care met the standard and whether it caused the harm, from someone who practices in that field.</p></div>
        <div><h3>A straight answer</h3><p>The strengths and the weak points, including when the records do not support the case.</p></div></div>
        </div></section>

        <section className="pale"><div className="w"><h2>An example of our work</h2><p><em>Anonymized. Identifying details are left out.</em></p><div className="g3">
          <div><h3>The question</h3><p>A person with a long-standing seizure disorder was injured after a seizure at work. Had the demands of the job made the condition worse and led to the injury?</p></div>
          <div><h3>What our neurologist found</h3><p>The injury itself was real and documented. The history did not show that seizures became more frequent as the workload grew, so the records did not support the job as the cause.</p></div>
          <div><h3>Where it ended</h3><p>The written opinion separated the fact of the injury from its cause. The matter resolved before testimony was needed.</p></div>
        </div></div></section>
        <section><div className="w"><h2>Who reviews what</h2>{CASES.map((c) => (
            <div className="row" key={c.title}><h3>{c.title}</h3><p>{c.fields}</p></div>
          ))}
        </div></section>

        <section className="pale"><div className="w"><h2>From first call to testimony</h2><div className="g3">
        <div><h3>Within one business day</h3><p>You hear back with a named expert, a CV and a fee schedule. We check for conflicts before any engagement.</p></div>
        <div><h3>Record review</h3><p>Most reviews take 7 to 10 business days. Give us your deadline and we will tell you whether we can meet it.</p></div>
        <div><h3>Report and testimony</h3><p>If you go forward, the same physician can write the report and testify at deposition and trial.</p></div></div>
        </div></section>

        <section className="dark" id="inquiry"><div className="w two"><div><h2>Tell us about the case</h2><p className="lead">We work with plaintiff and defense counsel. Share the basics and any deadline, and please leave out patient names and records for now.</p></div>
            <AttorneyInquiryForm source="medical-expert-witness" />
          </div>
        </section>
      </main>
    </div>
  );
}
