-- FEK 2027
-- Migration 005: Secure aspirant status updates
-- Applied: 2026-12-14

CREATE OR REPLACE FUNCTION public.update_aspirant_status(
    p_contest_id UUID,
    p_new_status TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    IF NOT public.is_super_admin() THEN
        RAISE EXCEPTION 'Only SUPER_ADMIN can change aspirant status';
    END IF;

    IF p_new_status IS NULL
       OR p_new_status NOT IN (
           'REPORTED_ASPIRANT',
           'REGISTERED_ASPIRANT',
           'PARTY_CLEARED',
           'PARTY_NOMINEE',
           'IEBC_CONFIRMED'
       ) THEN
        RAISE EXCEPTION 'Invalid aspirant status';
    END IF;

    UPDATE public.candidate_contests
    SET
        aspirant_status = p_new_status,
        updated_at = NOW()
    WHERE id = p_contest_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Contest not found';
    END IF;
END;
$$;

REVOKE ALL ON FUNCTION
public.update_aspirant_status(UUID, TEXT)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION
public.update_aspirant_status(UUID, TEXT)
TO authenticated;
