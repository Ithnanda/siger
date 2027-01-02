-- Hak diberikan per tabel. Tabel baru harus menambah GRANT di migrasinya sendiri.
GRANT USAGE ON SCHEMA public TO siger_app;--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON "user", account, undangan TO siger_app;--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON session, verification, two_factor, rate_limit TO siger_app;--> statement-breakpoint
-- Riwayat hanya bisa dibaca dan ditambah.
GRANT SELECT, INSERT ON log_audit TO siger_app;
