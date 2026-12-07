-- +goose Up
-- +goose StatementBegin
CREATE TABLE IF NOT EXISTS discussions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    initiator_name TEXT NOT NULL,
    initiator_email_hash BYTEA NOT NULL,
    allowed_domain TEXT,
    initiator_enc_pub BYTEA NOT NULL,
    initiator_sig_pub BYTEA NOT NULL,
    k_min SMALLINT NOT NULL,
    join_deadline TIMESTAMPTZ NOT NULL,
    frozen_root TEXT,
    state TEXT NOT NULL,
    created_bucket TIMESTAMPTZ NOT NULL
);

-- invite table

CREATE TABLE IF NOT EXISTS invites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    discussion_id UUID NOT NULL REFERENCES discussions(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    token_hash BYTEA NOT NULL,
    sent_bucket TIMESTAMPTZ NOT NULL,
    used_bucket TIMESTAMPTZ,
    revoked_bucket TIMESTAMPTZ,
    UNIQUE(discussion_id, email)
);

-- member table
CREATE TABLE IF NOT EXISTS members (
    discussion_id UUID NOT NULL REFERENCES discussions(id) ON DELETE CASCADE,
    leaf_index INTEGER NOT NULL,
    commitment TEXT NOT NULL,
    PRIMARY KEY (discussion_id, leaf_index),
    UNIQUE(discussion_id, commitment)
);

CREATE TABLE IF NOT EXISTS email_code (
    email_hash BYTEA PRIMARY KEY,
    code_hash BYTEA NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    attempts SMALLINT NOT NULL DEFAULT 0
);
-- +goose StatementEnd
-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS email_code;
DROP TABLE IF EXISTS members;
DROP TABLE IF EXISTS invites;
DROP TABLE IF EXISTS discussions;
-- +goose StatementEnd
