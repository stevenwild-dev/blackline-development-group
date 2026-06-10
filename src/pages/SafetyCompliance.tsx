import { PageHeader, FinalCTA } from '@/components/PageHeader';

const items = [
  { title: 'Jobsite Safety', desc: 'Structured safety protocols are applied on every project, every day. Safety is a non-negotiable standard, not an add-on.' },
  { title: 'Professional Documentation', desc: 'Submittals, daily reports, RFIs, and closeout documentation are produced to the standard expected of public-sector projects.' },
  { title: 'Schedule Accountability', desc: 'Project milestones are tracked, communicated, and met. Schedule integrity is a core deliverable.' },
  { title: 'Public Agency Communication', desc: 'Clear, professional updates for owners, agencies, and stakeholders throughout every phase of work.' },
  { title: 'Subcontractor Coordination', desc: 'Vetted trade partners are managed under a single point of accountability with consistent expectations.' },
  { title: 'Clean Worksite Standards', desc: 'Jobsites are organized, secured, and respectful of the surrounding community and end users.' },
  { title: 'Compliance-Minded Project Delivery', desc: 'Execution is aligned with public-sector procurement, documentation, and reporting requirements.' },
];

export default function SafetyCompliance() {
  return (
    <div>
      <PageHeader
        eyebrow="Safety & Compliance"
        title="Operational standards built for public work."
        description="A serious posture toward safety, documentation, and stakeholder communication is the foundation of every Blackline project."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 border-t border-l border-border">
            {items.map((item, i) => (
              <div key={item.title} className="border-r border-b border-border p-8 md:p-10">
                <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display font-semibold text-xl mt-3 mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
