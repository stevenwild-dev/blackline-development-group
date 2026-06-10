import { PageHeader } from '@/components/PageHeader';
import { COMPANY } from '@/lib/company';

export default function Terms() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Terms of Service" />
      <section className="section-padding">
        <div className="container-narrow">
          <p className="text-muted-foreground leading-relaxed">
            These terms govern use of the {COMPANY.name} website. By accessing this site, you agree to
            use it for lawful purposes and in a manner consistent with applicable laws and regulations.
          </p>
          <h2 className="font-display text-2xl font-semibold mt-10 mb-4">Disclaimer</h2>
          <p className="text-muted-foreground leading-relaxed">
            Information on this site is provided for general purposes. Project-specific qualifications,
            certifications, and documentation are provided directly upon request.
          </p>
          <h2 className="font-display text-2xl font-semibold mt-10 mb-4">Contact</h2>
          <p className="text-muted-foreground leading-relaxed">
            For questions about these terms, contact {COMPANY.email}.
          </p>
        </div>
      </section>
    </div>
  );
}
