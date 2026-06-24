-- DKollah Foundation - Supabase Schema Setup
-- Run these migrations in your Supabase dashboard

-- ============================================
-- ENABLE EXTENSIONS
-- ============================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- CONTACT MESSAGES TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'read', 'responded')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for common queries
CREATE INDEX idx_contact_messages_email ON contact_messages(email);
CREATE INDEX idx_contact_messages_created_at ON contact_messages(created_at DESC);
CREATE INDEX idx_contact_messages_status ON contact_messages(status);

-- Add comment
COMMENT ON TABLE contact_messages IS 'Stores contact form submissions';

-- ============================================
-- NEWSLETTER SUBSCRIBERS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT NOW(),
  unsubscribed_at TIMESTAMP,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed', 'bounced')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_newsletter_subscribers_email ON newsletter_subscribers(email);
CREATE INDEX idx_newsletter_subscribers_status ON newsletter_subscribers(status);
CREATE INDEX idx_newsletter_subscribers_subscribed_at ON newsletter_subscribers(subscribed_at DESC);

-- Add comment
COMMENT ON TABLE newsletter_subscribers IS 'Stores newsletter subscribers';

-- ============================================
-- COMMENTS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS comments (
  id BIGSERIAL PRIMARY KEY,
  post_id INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  comment TEXT NOT NULL,
  approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_comments_approved ON comments(approved);
CREATE INDEX idx_comments_created_at ON comments(created_at DESC);

-- Add comment
COMMENT ON TABLE comments IS 'Stores blog/news comments (pending approval)';

-- ============================================
-- DONATIONS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS donations (
  id BIGSERIAL PRIMARY KEY,
  donor_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'NGN',
  gateway VARCHAR(50) NOT NULL CHECK (gateway IN ('flutterwave', 'stripe', 'paypal', 'manual')),
  transaction_reference VARCHAR(255) UNIQUE,
  payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'cancelled')),
  receipt_sent BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_donations_email ON donations(email);
CREATE INDEX idx_donations_transaction_reference ON donations(transaction_reference);
CREATE INDEX idx_donations_payment_status ON donations(payment_status);
CREATE INDEX idx_donations_created_at ON donations(created_at DESC);
CREATE INDEX idx_donations_gateway ON donations(gateway);

-- Add comment
COMMENT ON TABLE donations IS 'Stores donation transactions';

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

-- Contact Messages: Only authenticated admins can read/update
CREATE POLICY "Allow insert contact messages" ON contact_messages
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow select contact messages (authenticated only)" ON contact_messages
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Newsletter Subscribers: Subscribers can only read their own data
CREATE POLICY "Allow insert newsletter subscribers" ON newsletter_subscribers
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow select own subscriber data" ON newsletter_subscribers
  FOR SELECT
  USING (email = current_setting('jwt.claims.email', true));

-- Comments: Everyone can submit, only approved comments visible
CREATE POLICY "Allow insert comments" ON comments
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow select approved comments" ON comments
  FOR SELECT
  USING (approved = true);

-- Donations: Only authenticated admins can read
CREATE POLICY "Allow insert donations" ON donations
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow select donations (authenticated only)" ON donations
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- ============================================
-- AUDIT FUNCTIONS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables
CREATE TRIGGER contact_messages_updated_at
BEFORE UPDATE ON contact_messages
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER newsletter_subscribers_updated_at
BEFORE UPDATE ON newsletter_subscribers
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER comments_updated_at
BEFORE UPDATE ON comments
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER donations_updated_at
BEFORE UPDATE ON donations
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- VIEWS FOR ANALYTICS
-- ============================================

-- Monthly donations summary
CREATE OR REPLACE VIEW v_donations_monthly AS
SELECT
  DATE_TRUNC('month', created_at)::DATE AS month,
  currency,
  COUNT(*) as total_donations,
  SUM(amount) as total_amount,
  AVG(amount) as average_donation,
  MIN(amount) as min_donation,
  MAX(amount) as max_donation
FROM donations
WHERE payment_status = 'completed'
GROUP BY DATE_TRUNC('month', created_at), currency
ORDER BY month DESC;

-- Newsletter growth summary
CREATE OR REPLACE VIEW v_newsletter_growth AS
SELECT
  DATE_TRUNC('month', subscribed_at)::DATE AS month,
  COUNT(*) as new_subscribers
FROM newsletter_subscribers
WHERE status = 'active'
GROUP BY DATE_TRUNC('month', subscribed_at)
ORDER BY month DESC;

-- ============================================
-- SAMPLE DATA (OPTIONAL - Remove in production)
-- ============================================

-- You can uncomment this to add sample data for testing

-- INSERT INTO contact_messages (name, email, phone, subject, message, status) VALUES
-- ('John Doe', 'john@example.com', '+1234567890', 'Partnership Inquiry', 'I would like to explore partnership opportunities with DKollah Foundation.', 'new');

-- INSERT INTO newsletter_subscribers (email, status) VALUES
-- ('subscriber1@example.com', 'active'),
-- ('subscriber2@example.com', 'active');

-- INSERT INTO comments (post_id, name, email, comment, approved) VALUES
-- (1, 'Jane Smith', 'jane@example.com', 'Great work! This initiative is making a real difference.', true);
