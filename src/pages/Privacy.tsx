import { PageHeader } from '@/components/PageHeader';
import { COMPANY } from '@/lib/company';

export default function Privacy() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <section className="section-padding">
        <div className="container-narrow prose prose-neutral max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            {COMPANY.name} respects the privacy of every individual and organization that contacts us.
            Information submitted through this website is used solely to respond to inquiries and to
            support the project discussion process.
          </p>
          <h2 className="font-display text-2xl font-semibold mt-10 mb-4">Information We Collect</h2>
          <p className="text-muted-foreground leading-relaxed">
            We collect information you voluntarily provide through contact forms, including name,
            organization, email, phone, project type, timeline, and message details.
          </p>
          <h2 className="font-display text-2xl font-semibold mt-10 mb-4">How We Use Information</h2>
          <p className="text-muted-foreground leading-relaxed">
            Information is used to respond to inquiries, prepare capabilities statements, and discuss
            potential projects. We do not sell or share personal information with third parties.
          </p>
          <h2 className="font-display text-2xl font-semibold mt-10 mb-4">Contact</h2>
          <p className="text-muted-foreground leading-relaxed">
            For privacy questions, contact us at {COMPANY.email}.
          </p>
        </div>
      </section>
    </div>
  );
}
