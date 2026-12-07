DROP TRIGGER IF EXISTS on_auth_user_created_role ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user_role();

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT _user_id = auth.uid() AND EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.booked_times(date) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.booked_times(date) TO service_role;

DROP POLICY IF EXISTS "Anyone can leave a review" ON public.reviews;
REVOKE INSERT ON public.reviews FROM anon, authenticated;
GRANT ALL ON public.reviews TO service_role;

DROP POLICY IF EXISTS "Members cancel own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Members see own bookings" ON public.bookings;