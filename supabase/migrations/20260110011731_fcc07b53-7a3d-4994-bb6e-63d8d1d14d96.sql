-- Create a function to check if any admin exists (for first admin setup)
CREATE OR REPLACE FUNCTION public.admin_exists()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS(SELECT 1 FROM admin_users LIMIT 1);
$$;

-- Allow authenticated users to insert themselves as admin ONLY if no admins exist
CREATE POLICY "First admin can self-register"
ON public.admin_users
FOR INSERT
WITH CHECK (
  auth.uid() = user_id 
  AND NOT EXISTS (SELECT 1 FROM admin_users)
);

-- Grant execute permission on the function
GRANT EXECUTE ON FUNCTION public.admin_exists() TO anon, authenticated;