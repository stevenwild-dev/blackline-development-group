import { PageHeader, FinalCTA } from '@/components/PageHeader';
import { HardHat, Layers, Truck, Landmark, Building2, ClipboardList, Briefcase, FileText, Users, ShieldCheck } from 'lucide-react';

const capabilities = [
  { icon: HardHat, title: 'General Contracting', desc: 'Full-service construction management across public and commercial projects.' },
  { icon: Layers, title: 'Land Development', desc: 'Planning and execution of land development for institutional and commercial use.' },
  { icon: Truck, title: 'Site Preparation', desc: 'Grading, clearing, and prep work to set new projects up for success.' },
  { icon: Landmark, title: 'Municipal Projects', desc: 'Construction services aligned with the requirements of city and county owners.' },
  { icon: Building2, title: 'School & Public Facility Improvements', desc: 'Renovations and upgrades for school districts and public facilities.' },
  { icon: ClipboardList, title: 'Infrastructure Support', desc: 'Support work for utility, roadway, and public infrastructure projects.' },
  { icon: Briefcase, title: 'Commercial Construction', desc: 'Ground-up and improvement work for commercial development clients.' },
  { icon: FileText, title: 'Project Management', desc: 'Coordinated planning, scheduling, and reporting from start to finish.' },
  { icon: Users, title: 'Subcontractor Coordination', desc: 'Vetted trade partners managed under a single point of accountability.' },
  { icon: ShieldCheck, title: 'Bid & Procurement Support', desc: 'Documentation and process support tailored to public procurement.' },
];

export default function Capabilities() {
  return (
    <div>
      <PageHeader
        eyebrow="Capabilities"
        title="What Blackline delivers."
        description="A complete set of construction and development services structured for public-sector and commercial owners."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 border-t border-l border-border">
            {capabilities.map((cap, i) => (
              <div key={cap.title} className="border-r border-b border-border p-8 md:p-10">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <cap.icon className="h-7 w-7 text-foreground" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="font-display text-xl font-semibold mt-2 mb-2">{cap.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 border border-border bg-muted/50">
            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
              Certifications, insurance, bonding capacity, and procurement documentation available upon
              request. Contact our team for a complete capabilities statement tailored to your project.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
