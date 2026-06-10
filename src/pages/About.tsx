import { PageHeader, FinalCTA } from '@/components/PageHeader';
import { COMPANY } from '@/lib/company';

const values = [
  { title: 'Discipline', desc: 'Structured processes. Predictable execution. No surprises.' },
  { title: 'Communication', desc: 'Direct, professional, and timely with every stakeholder.' },
  { title: 'Accountability', desc: 'We own schedule, scope, and quality on every project.' },
  { title: 'Documentation', desc: 'Records built for the scrutiny of public-sector work.' },
];

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="About"
        title="A general contractor structured for the public sector."
        description={`${COMPANY.name} is a general contractor and land development firm focused on government, municipal, school district, city, county, state, federal, and public-sector projects.`}
      />

      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Our Approach</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight text-balance">
              Built for serious projects with serious owners.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-2 space-y-6 text-muted-foreground leading-relaxed text-lg">
            <p>
              Public-sector projects demand more than capability — they demand a contractor who shows up
              with the right structure, documentation, and discipline. Blackline is built around those
              expectations.
            </p>
            <p>
              We work alongside municipalities, school districts, public agencies, and commercial
              developers as a dependable construction partner. Our team treats every project with the
              seriousness it deserves, from preconstruction through closeout.
            </p>
            <p className="text-foreground">
              Certifications, insurance, bonding capacity, and procurement documentation available upon
              request.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/60 border-y border-border">
        <div className="container-wide">
          <p className="eyebrow mb-4">What We Stand For</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-12 max-w-2xl text-balance">
            Four standards that define how we work.
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
            {values.map((v, i) => (
              <div key={v.title} className="bg-background border-r border-b border-border p-8">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <h3 className="font-display font-semibold text-xl mt-6 mb-3">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
