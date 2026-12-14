-- FEK 2027
-- Migration 003: Aspirant evidence access security
-- Applied: 2026-12-14

-- Active administrators can view evidence.
CREATE POLICY "Active admins can view aspirant evidence"
ON public.aspirant_evidence
FOR SELECT
TO authenticated
USING (
    public.is_active_admin()
);

-- Active administrators can submit evidence.
CREATE POLICY "Active admins can submit aspirant evidence"
ON public.aspirant_evidence
FOR INSERT
TO authenticated
WITH CHECK (
    public.is_active_admin()
);

-- Allow authenticated administrators to read evidence.
GRANT SELECT
ON TABLE public.aspirant_evidence
TO authenticated;

-- Allow submission of evidence details only.
-- Review fields remain protected.
GRANT INSERT (
    contest_id,
    source_type,
    source_title,
    source_url,
    publication_date,
    evidence_notes
)
ON public.aspirant_evidence
TO authenticated;
