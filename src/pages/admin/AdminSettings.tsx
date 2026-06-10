import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Loader2, ArrowLeft, Save, Building, Clock, Phone, Mail, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface SiteSettings {
  id: string;
  business_name: string;
  phone_en: string;
  phone_es: string;
  hours: string;
  service_area: string;
  primary_cta: string;
  notification_emails: string[];
  social_facebook: string | null;
  social_instagram: string | null;
}

export default function AdminSettings() {
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [notificationEmailsText, setNotificationEmailsText] = useState('');

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate('/admin');
    }
  }, [user, isAdmin, authLoading, navigate]);

  useEffect(() => {
    if (user && isAdmin) {
      fetchSettings();
    }
  }, [user, isAdmin]);

  const fetchSettings = async () => {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .limit(1)
      .maybeSingle();

    if (error) {
      toast({ title: 'Error fetching settings', variant: 'destructive' });
    } else if (data) {
      setSettings(data);
      setNotificationEmailsText(data.notification_emails?.join(', ') || '');
    } else {
      // Create default settings if none exist
      const defaultSettings: Omit<SiteSettings, 'id'> = {
        business_name: 'Blackline Development Group',
        phone_en: '817-713-4319',
        phone_es: '817-495-3969',
        hours: 'Mon-Sat: 7AM-6PM',
        service_area: 'DFW / 817 Area',
        primary_cta: 'Request a Free Quote',
        notification_emails: [],
        social_facebook: null,
        social_instagram: null,
      };
      const { data: newData, error: insertError } = await supabase
        .from('site_settings')
        .insert(defaultSettings)
        .select()
        .single();

      if (insertError) {
        toast({ title: 'Error creating settings', variant: 'destructive' });
      } else {
        setSettings(newData);
      }
    }
    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!settings) return;

    setIsSaving(true);
    const emails = notificationEmailsText
      .split(',')
      .map(e => e.trim())
      .filter(e => e.length > 0);

    const { error } = await supabase
      .from('site_settings')
      .update({
        business_name: settings.business_name,
        phone_en: settings.phone_en,
        phone_es: settings.phone_es,
        hours: settings.hours,
        service_area: settings.service_area,
        primary_cta: settings.primary_cta,
        notification_emails: emails,
        social_facebook: settings.social_facebook || null,
        social_instagram: settings.social_instagram || null,
      })
      .eq('id', settings.id);

    if (error) {
      toast({ title: 'Error saving settings', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Settings saved successfully' });
    }
    setIsSaving(false);
  };

  const updateField = (field: keyof SiteSettings, value: string) => {
    if (settings) {
      setSettings({ ...settings, [field]: value });
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 px-6">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <Link to="/admin/dashboard">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="font-display font-bold">Site Settings</h1>
              <p className="text-xs text-primary-foreground/70">Blackline Development Group</p>
            </div>
          </div>
          <Button 
            onClick={handleSave} 
            disabled={isSaving}
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            {isSaving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Changes
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Business Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Business Information
            </CardTitle>
            <CardDescription>
              Basic information about your business
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="business_name">Business Name</Label>
              <Input
                id="business_name"
                value={settings?.business_name || ''}
                onChange={(e) => updateField('business_name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service_area">Service Area</Label>
              <Input
                id="service_area"
                value={settings?.service_area || ''}
                onChange={(e) => updateField('service_area', e.target.value)}
                placeholder="e.g., DFW / 817 Area"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="primary_cta">Primary CTA Text</Label>
              <Input
                id="primary_cta"
                value={settings?.primary_cta || ''}
                onChange={(e) => updateField('primary_cta', e.target.value)}
                placeholder="e.g., Request a Free Quote"
              />
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Contact Information
            </CardTitle>
            <CardDescription>
              Phone numbers displayed on the website
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone_en">English Phone Number</Label>
                <Input
                  id="phone_en"
                  value={settings?.phone_en || ''}
                  onChange={(e) => updateField('phone_en', e.target.value)}
                  placeholder="817-713-4319"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone_es">Spanish Phone Number</Label>
                <Input
                  id="phone_es"
                  value={settings?.phone_es || ''}
                  onChange={(e) => updateField('phone_es', e.target.value)}
                  placeholder="817-495-3969"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Business Hours
            </CardTitle>
            <CardDescription>
              Operating hours displayed on the website
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="hours">Hours</Label>
              <Textarea
                id="hours"
                value={settings?.hours || ''}
                onChange={(e) => updateField('hours', e.target.value)}
                placeholder="Mon-Sat: 7AM-6PM"
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Email Notifications
            </CardTitle>
            <CardDescription>
              Email addresses that will receive notifications for new leads (requires RESEND_API_KEY)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="notification_emails">Notification Emails</Label>
              <Textarea
                id="notification_emails"
                value={notificationEmailsText}
                onChange={(e) => setNotificationEmailsText(e.target.value)}
                placeholder="email1@example.com, email2@example.com"
                rows={2}
              />
              <p className="text-xs text-muted-foreground">
                Separate multiple emails with commas
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Social Links */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Share2 className="h-5 w-5" />
              Social Media
            </CardTitle>
            <CardDescription>
              Social media links displayed in the footer
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="social_facebook">Facebook URL</Label>
              <Input
                id="social_facebook"
                value={settings?.social_facebook || ''}
                onChange={(e) => updateField('social_facebook', e.target.value)}
                placeholder="https://facebook.com/yourbusiness"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="social_instagram">Instagram URL</Label>
              <Input
                id="social_instagram"
                value={settings?.social_instagram || ''}
                onChange={(e) => updateField('social_instagram', e.target.value)}
                placeholder="https://instagram.com/yourbusiness"
              />
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
