-- Create leads table
CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'es')),
  type TEXT NOT NULL DEFAULT 'estimate' CHECK (type IN ('estimate', 'contact')),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  address TEXT,
  service TEXT NOT NULL,
  description TEXT NOT NULL,
  contact_method TEXT NOT NULL DEFAULT 'call' CHECK (contact_method IN ('call', 'text', 'email')),
  urgency TEXT NOT NULL DEFAULT 'flexible' CHECK (urgency IN ('today', 'this_week', 'next_2_4_weeks', 'flexible')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'booked', 'closed')),
  notes TEXT,
  source_page TEXT,
  consent BOOLEAN NOT NULL DEFAULT false
);

-- Create lead_files table
CREATE TABLE public.lead_files (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create site_settings table (single row)
CREATE TABLE public.site_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  business_name TEXT NOT NULL DEFAULT 'Lynn General Contracting LLC',
  phone_en TEXT NOT NULL DEFAULT '817-713-4319',
  phone_es TEXT NOT NULL DEFAULT '817-495-3969',
  service_area TEXT NOT NULL DEFAULT 'Serving the DFW / 817 area and surrounding towns',
  hours TEXT NOT NULL DEFAULT 'Monday - Saturday: 7:00 AM - 6:00 PM',
  notification_emails TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  primary_cta TEXT NOT NULL DEFAULT 'Request a Free Quote',
  social_facebook TEXT,
  social_instagram TEXT,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create admin_users table to track admin status
CREATE TABLE public.admin_users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- RLS Policies for leads
-- Public can insert leads
CREATE POLICY "Anyone can create leads" 
ON public.leads 
FOR INSERT 
WITH CHECK (true);

-- Only authenticated admins can read leads
CREATE POLICY "Admins can view all leads" 
ON public.leads 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

-- Only authenticated admins can update leads
CREATE POLICY "Admins can update leads" 
ON public.leads 
FOR UPDATE 
USING (
  EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

-- Only authenticated admins can delete leads
CREATE POLICY "Admins can delete leads" 
ON public.leads 
FOR DELETE 
USING (
  EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

-- RLS Policies for lead_files
-- Public can insert files (linked to their lead submission)
CREATE POLICY "Anyone can upload lead files" 
ON public.lead_files 
FOR INSERT 
WITH CHECK (true);

-- Only authenticated admins can read files
CREATE POLICY "Admins can view all lead files" 
ON public.lead_files 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

-- RLS Policies for site_settings
-- Public can read site settings (needed for frontend)
CREATE POLICY "Anyone can read site settings" 
ON public.site_settings 
FOR SELECT 
USING (true);

-- Only admins can update site settings
CREATE POLICY "Admins can update site settings" 
ON public.site_settings 
FOR UPDATE 
USING (
  EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

-- RLS Policies for admin_users
-- Admins can read admin_users
CREATE POLICY "Admins can view admin users" 
ON public.admin_users 
FOR SELECT 
USING (
  auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

-- First admin setup: allow insert when no admins exist
CREATE POLICY "Allow first admin setup" 
ON public.admin_users 
FOR INSERT 
WITH CHECK (
  auth.uid() IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.admin_users)
);

-- Insert default site settings
INSERT INTO public.site_settings (business_name, phone_en, phone_es, service_area, hours, notification_emails) 
VALUES ('Lynn General Contracting LLC', '817-713-4319', '817-495-3969', 'Serving the DFW / 817 area and surrounding towns', 'Monday - Saturday: 7:00 AM - 6:00 PM', ARRAY[]::TEXT[]);

-- Create storage bucket for lead files
INSERT INTO storage.buckets (id, name, public) VALUES ('lead-files', 'lead-files', true);

-- Storage policies for lead-files bucket
CREATE POLICY "Anyone can upload lead files to bucket" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'lead-files');

CREATE POLICY "Anyone can view lead files" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'lead-files');

CREATE POLICY "Admins can delete lead files" 
ON storage.objects 
FOR DELETE 
USING (
  bucket_id = 'lead-files' AND EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for site_settings timestamp updates
CREATE TRIGGER update_site_settings_updated_at
BEFORE UPDATE ON public.site_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();