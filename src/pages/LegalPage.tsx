import type { ReactNode } from 'react';
import { SEO } from '@/components/SEO';
import { Navigation } from '@/components/Navigation';

const CONTACT_EMAIL = 'support@apexmedlaw.com';
const UPDATED = 'December 12, 2026';

function LegalLayout({ title, path, description, children }: {
  title: string;
  path: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <SEO title={title} description={description} path={path} />
      <Navigation />
      <main className="relative pt-24 pb-20 min-h-screen bg-clinical">
        <article className="max-w-3xl mx-auto px-6 lg:px-12 space-y-6 text-text-secondary leading-relaxed">
          <h1 className="font-display text-display-md text-foreground">{title}</h1>
          <p className="text-sm">Last updated {UPDATED}</p>
          {children}
        </article>
      </main>
    </div>
  );
}

function H2({ id, children }: { id?: string; children: ReactNode }) {
  return <h2 id={id} className="font-display text-xl text-foreground pt-4 scroll-mt-28">{children}</h2>;
}

export function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      path="/privacy"
      description="How ApexMedLaw handles the information attorneys and visitors share through this website."
    >
      <p>
        ApexMedLaw connects attorneys with physician expert witnesses. This page explains what
        information we collect through apexmedlaw.com and how we use it.
      </p>
      <H2>What we collect</H2>
      <p>
        When you send a case inquiry or apply to join our expert panel, we receive what you enter in
        the form, such as your name, firm, email address, phone number and a short description of
        the matter. We also receive basic technical information that any website receives, such as
        your browser type and the pages you visit.
      </p>
      <H2>How we use it</H2>
      <p>
        We use your information to respond to your inquiry, check for conflicts, match your matter
        with a suitable physician and follow up about that matter. We do not sell your information.
      </p>
      <H2>Analytics</H2>
      <p>
        We may use Google Analytics and Google Ads measurement to understand how visitors find and
        use the site, including whether a case inquiry form was submitted. These tools use cookies.
        You can block or delete cookies in your browser settings.
      </p>
      <H2 id="medical-records">Medical records and protected health information</H2>
      <p>
        Please do not send medical records or other protected health information through the
        website form. Once we are engaged on a matter, we arrange a secure way to transfer records,
        and we handle them only for the purpose of that engagement.
      </p>
      <H2>Sharing</H2>
      <p>
        We share inquiry details with the physician we propose for your matter and with service
        providers that help us run the site and our email. We may disclose information when the
        law requires it.
      </p>
      <H2>Your choices</H2>
      <p>
        To ask what we hold about you, or to ask us to delete it, email{' '}
        <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      path="/terms"
      description="Terms for using the ApexMedLaw website."
    >
      <p>By using apexmedlaw.com you agree to these terms.</p>
      <H2>No medical or legal advice</H2>
      <p>
        Content on this site is general information for attorneys and other professionals. It is not
        medical advice, it is not legal advice, and it does not create a physician-patient or
        attorney-client relationship.
      </p>
      <H2>Engagements</H2>
      <p>
        Submitting a form or contacting us does not engage ApexMedLaw or any physician. An
        engagement begins only after a conflict check and a signed written agreement that sets out
        the scope and fees.
      </p>
      <H2>Site content</H2>
      <p>
        We work to keep the site accurate, but it is provided as is. Physician availability,
        specialties and credentials described on the site can change. The site's text, design and
        logos belong to ApexMedLaw and may not be copied without permission.
      </p>
      <H2>Contact</H2>
      <p>
        Questions about these terms can go to{' '}
        <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalLayout>
  );
}
