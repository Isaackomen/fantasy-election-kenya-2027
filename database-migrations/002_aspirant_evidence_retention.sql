-- FEK 2027
-- Migration 002: Preserve aspirant evidence records
-- Applied: 2026-12-14

ALTER TABLE public.aspirant_evidence
DROP CONSTRAINT aspirant_evidence_contest_id_fkey;

ALTER TABLE public.aspirant_evidence
ADD CONSTRAINT aspirant_evidence_contest_id_fkey
FOREIGN KEY (contest_id)
REFERENCES public.candidate_contests(id)
ON DELETE RESTRICT;
