-- presence
CREATE TABLE IF NOT EXISTS "presence" (
	"user_id" text PRIMARY KEY NOT NULL,
	"last_seen" timestamp with time zone DEFAULT now() NOT NULL
);
