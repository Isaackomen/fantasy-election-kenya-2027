-- FEK 2027
-- Migration 004: Secure aspirant evidence review
-- Applied: 2026-12-14

CREATE OR REPLACE FUNCTION public.review_aspirant_evidence(
    p_evidence_id UUID,
    p_review_status TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    IF NOT public.is_super_admin() THEN
        RAISE EXCEPTION 'Only SUPER_ADMIN can review evidence';
    END IF;

    IF p_review_status IS NULL
       OR p_review_status NOT IN ('ACCEPTED', 'REJECTED') THEN
        RAISE EXCEPTION 'Invalid evidence review status';
    END IF;

    UPDATE public.aspirant_evidence
    SET
        review_status = p_review_status,
        reviewed_by = (SELECT auth.uid()),
        reviewed_at = NOW()
    WHERE id = p_evidence_id
      AND review_status = 'PENDING';

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'Evidence not found or has already been reviewed';
    END IF;
END;
$$;

REVOKE ALL ON FUNCTION
public.review_aspirant_evidence(UUID, TEXT)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION
public.review_aspirant_evidence(UUID, TEXT)
TO authenticated;
