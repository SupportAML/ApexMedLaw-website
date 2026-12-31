import { useState } from 'react';
import { CheckCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FoundUsField } from '@/components/FoundUsField';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { adClick, trackLead } from '@/lib/analytics';

const CONTACT_EMAIL = 'support@apexmedlaw.com';
const CASE_TYPES = ['Personal Injury', 'Medical Malpractice', 'IME', 'Workers Compensation', 'Other'];

interface DivisionCaseFormProps {
  /** Division name, e.g. "Neurology". Sent as the specialty. */
  specialty: string;
  /** Division slug, used for lead-source attribution. */
  slug: string;
}

/**
 * Short case-inquiry form shown directly on a division page, so an attorney can
 * send a case without leaving the page. Posts to the existing /api/contact route.
 */
export function DivisionCaseForm({ specialty, slug }: DivisionCaseFormProps) {
  const [form, setForm] = useState({
    name: '', lawFirm: '', email: '', phone: '', caseType: '', deadline: '', caseDetails: '', foundUs: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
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
          caseType: form.caseType,
          specialty,
          urgentDeadline: form.deadline ? 'yes' : 'no',
          deadlineDetails: form.deadline,
          caseDetails: form.caseDetails,
          foundUs: form.foundUs,
          source: `division-${slug}`,
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      trackLead(`division_${slug}`);
      setSubmitted(true);
    } catch {
      setError(`Something went wrong. Please email us directly at ${CONTACT_EMAIL}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-10">
        <CheckCircle size={40} className="text-electric mb-4" />
        <h3 className="font-display font-bold text-2xl text-navy mb-2">Case received</h3>
        <p className="text-slate-600 max-w-md">
          We'll run a conflict check and reply within one business day with {specialty.toLowerCase()} expert
          availability, a CV and our fee schedule.
        </p>
      </div>
    );
  }

  const field = 'w-full px-4 py-3 rounded-xl border-border focus:border-electric focus:ring-electric';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="dcf-name" className="block text-sm font-medium text-navy mb-2">Name *</label>
          <Input id="dcf-name" name="name" value={form.name} onChange={update} required className={field} />
        </div>
        <div>
          <label htmlFor="dcf-firm" className="block text-sm font-medium text-navy mb-2">Law firm *</label>
          <Input id="dcf-firm" name="lawFirm" value={form.lawFirm} onChange={update} required className={field} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="dcf-email" className="block text-sm font-medium text-navy mb-2">Email *</label>
          <Input id="dcf-email" name="email" type="email" value={form.email} onChange={update} required className={field} />
        </div>
        <div>
          <label htmlFor="dcf-phone" className="block text-sm font-medium text-navy mb-2">Phone</label>
          <Input id="dcf-phone" name="phone" type="tel" value={form.phone} onChange={update} className={field} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="dcf-type" className="block text-sm font-medium text-navy mb-2">Case type</label>
          <select
            id="dcf-type"
            name="caseType"
            value={form.caseType}
            onChange={update}
            className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm focus:border-electric focus:outline-none"
          >
            <option value="">Select...</option>
            {CASE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="dcf-deadline" className="block text-sm font-medium text-navy mb-2">
            Expert disclosure deadline, if any
          </label>
          <Input id="dcf-deadline" name="deadline" value={form.deadline} onChange={update} placeholder="e.g. March 15" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="dcf-details" className="block text-sm font-medium text-navy mb-2">
          A few lines about the case *
        </label>
        <Textarea
          id="dcf-details"
          name="caseDetails"
          value={form.caseDetails}
          onChange={update}
          required
          rows={4}
          placeholder="Injury or diagnosis, what you think was missed or caused, and which side you represent. Please don't attach medical records here."
          className={field}
        />
      </div>

      <FoundUsField id="dcf-found-us" value={form.foundUs} onChange={update} />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button
        type="submit"
        disabled={isSubmitting}
        size="lg"
        className="bg-electric hover:bg-electric/90 text-white font-medium px-8 py-6 rounded-full flex items-center gap-2"
      >
        {isSubmitting ? 'Sending...' : 'Send this case for review'}
        <Send size={18} />
      </Button>
    </form>
  );
}
