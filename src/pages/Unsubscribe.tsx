import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export default function Unsubscribe() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [state, setState] = useState<'loading' | 'ready' | 'already' | 'invalid' | 'done' | 'error'>('loading');
  const [email, setEmail] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!token) {
      setState('invalid');
      return;
    }
    (async () => {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`,
          { headers: { apikey: SUPABASE_ANON } }
        );
        const data = await res.json().catch(() => ({}));
        if (res.ok && data?.valid) {
          setEmail(data.email || '');
          setState(data.alreadyUnsubscribed ? 'already' : 'ready');
        } else {
          setState('invalid');
        }
      } catch {
        setState('error');
      }
    })();
  }, [token]);

  const confirm = async () => {
    setSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke('handle-email-unsubscribe', { body: { token } });
      if (error) throw error;
      setState('done');
    } catch {
      setState('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader eyebrow="Email" title="Unsubscribe" description="Manage email preferences for Blackline Development Group." />
      <section className="section-padding">
        <div className="container-wide max-w-xl">
          {state === 'loading' && <p className="text-muted-foreground">Validating your request…</p>}
          {state === 'invalid' && (
            <p className="text-muted-foreground">This unsubscribe link is invalid or has expired.</p>
          )}
          {state === 'error' && (
            <p className="text-muted-foreground">Something went wrong. Please try again later.</p>
          )}
          {state === 'already' && (
            <p className="text-muted-foreground">{email || 'This address'} is already unsubscribed.</p>
          )}
          {state === 'ready' && (
            <div className="space-y-6">
              <p>Confirm you want to unsubscribe <strong>{email}</strong> from Blackline Development Group emails.</p>
              <Button onClick={confirm} disabled={submitting} className="rounded-none bg-foreground text-background hover:bg-foreground/90">
                {submitting ? 'Working…' : 'Confirm Unsubscribe'}
              </Button>
            </div>
          )}
          {state === 'done' && <p>You've been unsubscribed. We're sorry to see you go.</p>}
        </div>
      </section>
    </div>
  );
}
