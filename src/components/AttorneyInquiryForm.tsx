import { useState } from 'react';
import { FoundUsField } from '@/components/FoundUsField';
import { adClick, trackLead } from '@/lib/analytics';

const CONTACT_EMAIL = 'support@apexmedlaw.com';

const EMPTY_FORM = { name: '', lawFirm: '', email: '', phone: '', deadline: '', caseDetails: '', foundUs: '' };

interface AttorneyInquiryFormProps {
  /** Page name sent with the inquiry, such as 'medical-expert-witness'. */
  source: string;
}

/** Attorney inquiry form for the search landing pages. Styled by MedicalExpertWitnessPage.css, inside a `.mew` wrapper. */
export function AttorneyInquiryForm({ source }: AttorneyInquiryFormProps) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adClick: adClick(),
          name: form.name,
          lawFirm: form.lawFirm,
          email: form.email,
          phone: form.phone,
          urgentDeadline: form.deadline ? 'yes' : 'no',
          deadlineDetails: form.deadline,
          caseDetails: form.caseDetails,
          foundUs: form.foundUs,
          source,
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      trackLead(source.replaceAll('-', '_'));
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="mew-form mew-sent" role="status">
        <h3>We have your case</h3>
        <p>Within one business day, we will reply with a named expert, a CV and a fee schedule.</p>
      </div>
    );
  }

  return (
    <form className="mew-form" onSubmit={handleSubmit}>
      <label>Your name<input name="name" autoComplete="name" value={form.name} onChange={update} required /></label>
      <label>Law firm<input name="lawFirm" autoComplete="organization" value={form.lawFirm} onChange={update} required /></label>
      <label>Email<input type="email" name="email" autoComplete="email" value={form.email} onChange={update} required /></label>
      <label>Phone (optional)<input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update} /></label>
      <label className="full">Next deadline, if any<input name="deadline" value={form.deadline} onChange={update} /></label>
      <label className="full">What happened, and what do you need?<textarea name="caseDetails" rows={4} value={form.caseDetails} onChange={update} required /></label>
      <div className="full"><FoundUsField id="mew-found-us" value={form.foundUs} onChange={update} /></div>
      {status === 'failed' && (
        <p className="full mew-error" role="alert">
          That did not go through. Please email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      )}
      <div className="full">
        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Submit a case'}
        </button>
        <p style={{ fontSize: '0.875rem', opacity: 0.8, marginTop: '0.5rem' }}>
          We reply within one business day with expert availability, CV and fee schedule.
        </p>
      </div>
    </form>
  );
}
