-- Fix: make set_updated_at search_path immutable (defensive against schema-shadowing attacks)
ALTER FUNCTION public.set_updated_at() SET search_path = '';
ALTER FUNCTION public.set_updated_at() NOT LEAKPROOF;
