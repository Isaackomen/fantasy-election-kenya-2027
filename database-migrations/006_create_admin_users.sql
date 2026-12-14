-- FEK 2027
-- Admin users table
-- Original application date: 2026-12-14

CREATE TABLE public.admin_users (
    user_id UUID PRIMARY KEY
        REFERENCES auth.users(id)
        ON DELETE CASCADE,

    role TEXT NOT NULL DEFAULT 'ELECTION_ADMIN'
        CHECK (role IN ('SUPER_ADMIN', 'ELECTION_ADMIN')),

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_by UUID
        REFERENCES auth.users(id),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_users
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.admin_users
FROM PUBLIC, anon, authenticated;
