import { useState } from 'react';
import { z } from 'zod';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { supabase } from '@/integrations/supabase/client';

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  organization: z.string().trim().min(1, 'Organization is required').max(150),
  email: z.string().trim().email('Valid email required').max(200),
  phone: z.string().trim().min(7, 'Phone is required').max(30),
  projectType: z.string().min(1, 'Project type is required'),
  timeline: z.string().min(1, 'Estimated timeline is required'),
  message: z.string().trim().min(10, 'Please provide a brief description').max(2000),
});

export default function Contact() {
  const [form, setForm] = useState({
    name: '', organization: '', email: '', phone: '',
    projectType: '', timeline: '', message: '',
  });
  // Honeypot — bots fill hidden fields; humans don't.
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (website) {
      // Silently pretend success for bots.
      toast.success('Thank you. A member of the Blackline team will be in touch.');
      setForm({ name: '', organization: '', email: '', phone: '', projectType: '', timeline: '', message: '' });
      return;
    }
    const result = schema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }
    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke('send-transactional-email', {
        body: {
          templateName: 'contact-notification',
          recipientEmail: COMPANY.email,
          replyTo: form.email,
          idempotencyKey: `contact-${form.email}-${Date.now()}`,
          templateData: {
            ...form,
            submittedAt: new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }) + ' CT',
          },
        },
      });
      if (error || (data && (data as any).error)) {
        throw new Error(error?.message || (data as any)?.error || 'Send failed');
      }
      toast.success('Thank you. A member of the Blackline team will be in touch.');
      setForm({ name: '', organization: '', email: '', phone: '', projectType: '', timeline: '', message: '' });
    } catch (err) {
      console.error('Contact form send failed', err);
      toast.error('Sorry — we couldn\'t send your message. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Discuss an Upcoming Public-Sector Project"
        description="Contact Blackline Development Group to request a capabilities statement, discuss an upcoming project, or provide procurement documentation."
      />

      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-12 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <p className="eyebrow mb-3">Direct Contact</p>
              <div className="space-y-4 mt-6">
                <a href={`tel:${COMPANY.phoneTel}`} className="flex items-start gap-4 group">
                  <Phone className="h-5 w-5 mt-1 text-muted-foreground" strokeWidth={1.5} />
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                    <div className="font-display text-lg font-semibold group-hover:text-foreground/70">{COMPANY.phone}</div>
                  </div>
                </a>
                <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-4 group">
                  <Mail className="h-5 w-5 mt-1 text-muted-foreground" strokeWidth={1.5} />
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
                    <div className="font-display text-base font-semibold group-hover:text-foreground/70 break-all">{COMPANY.email}</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="p-6 border border-border bg-muted/50">
              <p className="eyebrow mb-3">Procurement</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Certifications, insurance, bonding capacity, and procurement documentation available
                upon request.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8" id="contact-form">
            <p className="eyebrow mb-3">Project Inquiry</p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6 max-w-2xl">
              Request a capabilities statement, project discussion, or procurement documentation.
            </h2>
            <form onSubmit={handleSubmit} className="border border-border p-6 md:p-10 space-y-6 bg-background">
              {/* Honeypot field — visually hidden, ignored by humans */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-none" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input id="organization" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} className="rounded-none" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-none" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-none" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="projectType">Project Type</Label>
                  <Select value={form.projectType} onValueChange={(v) => setForm({ ...form, projectType: v })}>
                    <SelectTrigger className="rounded-none"><SelectValue placeholder="Select project type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="municipal">Municipal</SelectItem>
                      <SelectItem value="school">School District</SelectItem>
                      <SelectItem value="city-county">City / County</SelectItem>
                      <SelectItem value="state-federal">State / Federal</SelectItem>
                      <SelectItem value="public-facility">Public Facility</SelectItem>
                      <SelectItem value="land-development">Land Development</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timeline">Estimated Timeline</Label>
                  <Select value={form.timeline} onValueChange={(v) => setForm({ ...form, timeline: v })}>
                    <SelectTrigger className="rounded-none"><SelectValue placeholder="Select timeline" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate</SelectItem>
                      <SelectItem value="1-3-months">1–3 months</SelectItem>
                      <SelectItem value="3-6-months">3–6 months</SelectItem>
                      <SelectItem value="6-12-months">6–12 months</SelectItem>
                      <SelectItem value="12-plus">12+ months</SelectItem>
                      <SelectItem value="planning">Planning phase</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-none" required />
              </div>

              <Button type="submit" disabled={submitting} size="lg" className="rounded-none bg-foreground text-background hover:bg-foreground/90 w-full sm:w-auto">
                {submitting ? 'Sending...' : 'Discuss an Upcoming Project With Blackline'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
