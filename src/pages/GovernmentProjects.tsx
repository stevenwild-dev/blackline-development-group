import { PageHeader, FinalCTA } from '@/components/PageHeader';
import { ArrowRight } from 'lucide-react';

const focusAreas = [
  { title: 'City and Municipal Projects', desc: 'Construction services aligned with the requirements of city governments and municipal departments.' },
  { title: 'County and State Projects', desc: 'Capital improvements, facility work, and public projects for county and state agencies.' },
  { title: 'Federal Contracting Opportunities', desc: 'Work pursued under federal procurement processes and contracting frameworks.' },
  { title: 'School District Improvements', desc: 'Renovations and improvements for K-12 and higher-education facilities.' },
  { title: 'Public Facility Upgrades', desc: 'Modernization and improvement work for public-use buildings and facilities.' },
  { title: 'Site and Infrastructure Preparation', desc: 'Grading, utilities, and site preparation for new public projects.' },
  { title: 'Parks, Public Works, and Civic Improvements', desc: 'Construction support for parks, public works, and civic infrastructure.' },
];

export default function GovernmentProjects() {
  return (
    <div>
      <PageHeader
        eyebrow="Government Projects"
        title="Structured for public-sector procurement."
        description="Blackline is organized around the requirements of government, municipal, school district, city, county, state, and federal work."
      />

      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Focus Areas</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight text-balance">
              Where Blackline pursues work.
            </h2>
            <div className="mt-8 p-6 border border-border bg-muted/50">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Certifications, insurance, bonding capacity, and procurement documentation available
                upon request.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-border border-y border-border">
              {focusAreas.map((area, i) => (
                <li key={area.title} className="py-6 group">
                  <div className="flex items-start gap-6">
                    <span className="font-mono text-xs text-muted-foreground pt-1.5">{String(i + 1).padStart(2, '0')}</span>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold mb-1">{area.title}</h3>
                      <p className="text-muted-foreground">{area.desc}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground mt-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
