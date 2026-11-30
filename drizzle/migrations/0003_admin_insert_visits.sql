GRANT INSERT ON public.bookings TO authenticated;
CREATE POLICY "Admins add visits" ON public.bookings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));