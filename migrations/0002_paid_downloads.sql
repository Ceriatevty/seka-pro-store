ALTER TABLE orders ADD COLUMN download_token TEXT;
ALTER TABLE orders ADD COLUMN download_expires_at TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_download_token ON orders(download_token);
