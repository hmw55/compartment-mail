-- 1. High-level layout cards (e.g., "HMW", "Root & Bower")
CREATE TABLE IF NOT EXISTS context_groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    color_theme TEXT DEFAULT '#2563eb',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Mailbox credentials tied to specific context groups
CREATE TABLE IF NOT EXISTS mailboxes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_id INTEGER NOT NULL,
    email_address TEXT NOT NULL UNIQUE,
    
    -- IMAP Target (Reading)
    imap_host TEXT NOT NULL,
    imap_port INTEGER DEFAULT 993,
    imap_username TEXT NOT NULL,
    imap_password_secret TEXT NOT NULL, -- Will pass through local secure keychain
    
    -- SMTP Target (Sending)
    smtp_host TEXT NOT NULL,
    smtp_port INTEGER DEFAULT 465,
    smtp_username TEXT NOT NULL,
    
    FOREIGN KEY (group_id) REFERENCES context_groups(id) ON DELETE CASCADE
);

-- 3. Ephemeral local metadata cache for rapid UI rendering
CREATE TABLE IF NOT EXISTS cached_headers (
    id TEXT PRIMARY KEY, -- Unique Message-ID string from IMAP
    mailbox_id INTEGER NOT NULL,
    subject TEXT,
    sender TEXT NOT NULL,
    date_received DATETIME,
    is_read BOOLEAN DEFAULT 0,
    snippet TEXT,
    FOREIGN KEY (mailbox_id) REFERENCES mailboxes(id) ON DELETE CASCADE
);