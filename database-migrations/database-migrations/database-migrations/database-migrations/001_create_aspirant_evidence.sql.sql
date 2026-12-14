-- FEK 2027
-- Migration: Create aspirant evidence register
-- Applied: 2026-12-14

CREATE TABLE public.aspirant_evidence (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    contest_id UUID NOT NULL
        REFERENCES public.candidate_contests(id)
        ON DELETE CASCADE,

    source_type TEXT NOT NULL
        CHECK (
            source_type IN (
                'PARTY_PUBLICATION',
                'MEDIA_REPORT',
                'IEBC_PUBLICATION',
                'OFFICIAL_DOCUMENT',
                'OTHER'
            )
        ),

    source_title TEXT NOT NULL,
    source_url TEXT,
    publication_date DATE,
    evidence_notes TEXT,

    review_status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK (
            review_status IN (
                'PENDING',
                'ACCEPTED',
                'REJECTED'
            )
        ),

    reviewed_by UUID REFERENCES auth.users(id),
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.aspirant_evidence
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.aspirant_evidence
FROM PUBLIC, anon, authenticated;
