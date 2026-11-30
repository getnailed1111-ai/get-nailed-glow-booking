CREATE OR REPLACE FUNCTION public.booked_times(_date date)
RETURNS TABLE(booking_time text, n bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT booking_time, count(*) FROM public.bookings
  WHERE booking_date = _date AND status <> 'cancelled'
  GROUP BY booking_time
$$;
REVOKE ALL ON FUNCTION public.booked_times(date) FROM public;
GRANT EXECUTE ON FUNCTION public.booked_times(date) TO anon, authenticated;