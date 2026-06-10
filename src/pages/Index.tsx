import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Building2, HardHat, Landmark, Truck, ClipboardList, ShieldCheck, FileText, Users, Briefcase, Layers, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '@/lib/company';

const capabilities = [
  { icon: HardHat, title: 'General Contracting' },
  { icon: Layers, title: 'Land Development' },
  { icon: Truck, title: 'Site Preparation' },
  { icon: Landmark, title: 'Municipal Projects' },
  { icon: Building2, title: 'School & Public Facility Improvements' },
  { icon: ClipboardList, title: 'Infrastructure Support' },
  { icon: Briefcase, title: 'Commercial Construction' },
  { icon: FileText, title: 'Project Management' },
  { icon: Users, title: 'Subcontractor Coordination' },
  { icon: ShieldCheck, title: 'Bid & Procurement Support' },
];

const focusAreas = [
  'City and municipal projects',
  'County and state projects',
  'Federal contracting opportunities',
  'School district improvements',
  'Public facility upgrades',
  'Site and infrastructure preparation',
  'Parks, public works, and civic improvements',
];

const safetyItems = [
  { title: 'Jobsite Safety', desc: 'Structured safety protocols on every project, every day.' },
  { title: 'Professional Documentation', desc: 'Detailed records, submittals, and reporting on schedule.' },
  { title: 'Schedule Accountability', desc: 'Milestones tracked, communicated, and met.' },
  { title: 'Public Agency Communication', desc: 'Clear, professional updates for owners and stakeholders.' },
  { title: 'Subcontractor Coordination', desc: 'Vetted partners managed under a single point of accountability.' },
  { title: 'Clean Worksite Standards', desc: 'Organized, secured, and respectful of the surrounding community.' },
  { title: 'Compliance-Minded Delivery', desc: 'Project execution aligned with public-sector requirements.' },
];

const performanceCards = [
  { title: 'Municipal & Public Works', desc: 'Construction and improvement work supporting city and county operations.' },
  { title: 'Facility Improvements', desc: 'Upgrades and renovations for schools, agencies, and public facilities.' },
  { title: 'Site Development', desc: 'Land preparation, grading, and infrastructure for new public projects.' },
];

export default function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative hero-gradient text-background overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'linear-gradient(hsl(var(--background) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--background) / 0.3) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        <div className="container-wide relative py-24 md:py-36">
          <div className="max-w-3xl">
            <p className="eyebrow text-background/60 mb-6">Government-Focused General Contractor</p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-balance">
              Built for Public Work.<br />
              <span className="text-background/70">Ready for Serious Projects.</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl text-background/75 max-w-2xl leading-relaxed">
              {COMPANY.name} is a government-focused general contractor serving municipalities, schools,
              public agencies, and commercial development projects with disciplined execution, clear
              communication, and professional project delivery.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-none bg-background text-foreground hover:bg-background/90">
                <Link to="/contact">Request Capabilities Statement <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-none bg-transparent border-background text-background hover:bg-background hover:text-foreground">
                <Link to="/contact">Contact Blackline</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="border-t border-background/15">
          <div className="container-wide grid grid-cols-2 md:grid-cols-4 text-background/70 text-xs uppercase tracking-[0.2em]">
            {['Municipal', 'School Districts', 'City & County', 'State & Federal'].map((t, i) => (
              <div key={t} className={`py-5 ${i > 0 ? 'md:border-l border-background/15' : ''} ${i === 1 || i === 3 ? 'border-l border-background/15' : ''}`}>
                <span className="block px-1">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLIC SECTOR PARTNER */}
      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">01 — Who We Serve</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight text-balance">
              A public-sector construction partner.
            </h2>
          </div>
          <div className="lg:col-span-8 lg:pt-2">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {COMPANY.name} supports municipalities, school districts, public agencies, and commercial
              development teams with disciplined construction management, land development, site
              preparation, and project execution.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                'Disciplined execution from preconstruction to closeout',
                'Clear, professional communication with public stakeholders',
                'Detailed documentation built for procurement environments',
                'Single point of accountability across every trade',
              ].map((line) => (
                <div key={line} className="flex items-start gap-3 border-t border-border pt-4">
                  <span className="text-xs font-semibold text-muted-foreground tracking-widest">→</span>
                  <p className="text-foreground">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="section-padding bg-muted/60 border-y border-border">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">02 — Capabilities</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-balance">
                A complete set of services for public and commercial projects.
              </h2>
            </div>
            <Button asChild variant="outline" className="rounded-none border-foreground self-start md:self-auto">
              <Link to="/capabilities">View All Capabilities <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5">
            {capabilities.map((cap, i) => (
              <div
                key={cap.title}
                className={`bg-background p-6 border-border ${i % 5 !== 0 ? 'lg:border-l' : ''} ${i >= 5 ? 'lg:border-t' : ''} ${i % 2 !== 0 ? 'sm:border-l lg:border-l' : ''} ${i >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${i >= 5 ? 'lg:border-t' : ''} border-t sm:border-t-0 first:border-t-0`}
              >
                <cap.icon className="h-6 w-6 text-foreground mb-6" strokeWidth={1.5} />
                <h3 className="font-display text-base font-semibold leading-tight">{cap.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOVERNMENT FOCUS */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-wide grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-background/60 mb-4">03 — Government Contracting Focus</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight text-balance">
              Structured for the work that public agencies actually need delivered.
            </h2>
            <p className="mt-6 text-background/70 leading-relaxed">
              Our organization is built around the requirements of public-sector procurement, schedule
              accountability, and documentation. We pursue work in environments where preparation,
              structure, and follow-through matter.
            </p>
            <div className="mt-8 p-6 border border-background/20 bg-background/[0.04]">
              <p className="text-sm text-background/80 leading-relaxed">
                Certifications, insurance, bonding capacity, and procurement documentation available
                upon request.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-background/15 border-y border-background/15">
              {focusAreas.map((area, i) => (
                <li key={area} className="flex items-center justify-between py-5 group">
                  <div className="flex items-center gap-6">
                    <span className="text-background/40 font-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display text-lg md:text-xl">{area}</span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-background/40 group-hover:translate-x-1 transition-transform" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SAFETY & COMPLIANCE */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-12 mb-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-4">04 — Safety & Compliance</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-balance leading-tight">
                Disciplined jobsites. Documented work. Reliable delivery.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-2">
              <p className="text-muted-foreground leading-relaxed text-lg">
                Public-sector work requires more than execution — it requires a serious posture toward
                safety, documentation, and stakeholder communication. Blackline is built around the
                operational standards expected of a credible public-sector contractor.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
            {safetyItems.map((item) => (
              <div key={item.title} className="border-r border-b border-border p-8">
                <div className="w-8 h-px bg-foreground mb-5" />
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAST PERFORMANCE */}
      <section className="section-padding bg-muted/60 border-y border-border">
        <div className="container-wide">
          <div className="max-w-3xl mb-12">
            <p className="eyebrow mb-4">05 — Past Performance</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-balance leading-tight">
              Representative experience, qualifications, and project references are available upon request.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              The categories below describe the types of work Blackline Development Group is structured to deliver. They are not claims of completed projects.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
            {performanceCards.map((card) => (
              <div key={card.title} className="bg-background p-8">
                <div className="flex items-center justify-between mb-8">
                  <span className="eyebrow">Sector</span>
                  <Landmark className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{card.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button asChild variant="outline" className="rounded-none border-foreground">
              <Link to="/past-performance">View Past Performance</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-background section-padding-sm">
        <div className="container-wide">
          <div className="border border-foreground p-10 md:p-16 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <p className="eyebrow mb-3">Get in Touch</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight text-balance">
                Discuss an Upcoming Public-Sector Project.
              </h2>
            </div>
            <div className="md:col-span-4 md:text-right">
              <Button asChild size="lg" className="rounded-none bg-foreground text-background hover:bg-foreground/90">
                <Link to="/contact">Contact Blackline <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
