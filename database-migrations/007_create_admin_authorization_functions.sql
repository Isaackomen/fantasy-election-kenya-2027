-- FEK 2027
-- Admin authorization functions
-- Original application date: 2026-12-14

CREATE OR REPLACE FUNCTION public.is_active_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.admin_users
        WHERE user_id = (SELECT auth.uid())
          AND is_active = TRUE
    );
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.admin_users
        WHERE user_id = (SELECT auth.uid())
          AND role = 'SUPER_ADMIN'
          AND is_active = TRUE
    );
$$;

REVOKE EXECUTE ON FUNCTION public.is_active_admin()
FROM PUBLIC, anon, authenticated;

REVOKE EXECUTE ON FUNCTION public.is_super_admin()
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.is_active_admin()
TO authenticated;

GRANT EXECUTE ON FUNCTION public.is_super_admin()
TO authenticated;
