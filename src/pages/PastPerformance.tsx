import { PageHeader, FinalCTA } from '@/components/PageHeader';
import { Landmark, Building2, Layers } from 'lucide-react';

const cards = [
  { icon: Landmark, title: 'Municipal & Public Works', desc: 'Construction and improvement work supporting city and county operations.' },
  { icon: Building2, title: 'Facility Improvements', desc: 'Upgrades and renovations for schools, agencies, and public facilities.' },
  { icon: Layers, title: 'Site Development', desc: 'Land preparation, grading, and infrastructure for new public projects.' },
];

export default function PastPerformance() {
  return (
    <div>
      <PageHeader
        eyebrow="Past Performance"
        title="Representative experience, qualifications, and project references are available upon request."
        description="The categories below describe the types of work Blackline Development Group is structured to deliver. They are not claims of completed projects."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
            {cards.map((card) => (
              <div key={card.title} className="bg-background p-8 md:p-10">
                <div className="flex items-center justify-between mb-8">
                  <span className="eyebrow">Sector</span>
                  <card.icon className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-3">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 border border-border bg-muted/50 max-w-3xl">
            <p className="eyebrow mb-3">Procurement Note</p>
            <p className="text-muted-foreground leading-relaxed">
              Representative experience, qualifications, and project references available upon request.
              Certifications, insurance, bonding capacity, and procurement documentation provided
              directly to qualified requesters.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
