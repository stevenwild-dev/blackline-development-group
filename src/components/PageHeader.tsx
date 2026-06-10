import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="hero-gradient text-background">
      <div className="container-wide py-20 md:py-28">
        <p className="eyebrow text-background/60 mb-4">{eyebrow}</p>
        <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight max-w-4xl text-balance">
          {title}
        </h1>
        {description && (
          <p className="mt-6 text-lg text-background/75 max-w-2xl leading-relaxed">{description}</p>
        )}
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="section-padding-sm bg-background">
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
  );
}
