const { getDb } = require('./database');

function initDb() {
  const db = getDb();

  // Create tables if they don't exist (original schema)
  db.exec(`
    CREATE TABLE IF NOT EXISTS submissions (
      id                  INTEGER PRIMARY KEY AUTOINCREMENT,
      name                TEXT    NOT NULL,
      surname             TEXT    NOT NULL,
      birth_date          TEXT    NOT NULL,
      email               TEXT    NOT NULL,
      privacy_accepted    INTEGER NOT NULL,
      phone               TEXT,
      postal_code         TEXT,
      country             TEXT,
      city                TEXT,
      newsletter          INTEGER NOT NULL DEFAULT 0,
      newsletter_langs    TEXT,
      newsletter_topics   TEXT,
      created_at          TEXT    NOT NULL,
      ip_address          TEXT,
      user_agent          TEXT
    );

    CREATE TABLE IF NOT EXISTS commands (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      type          TEXT    NOT NULL,
      status        TEXT    NOT NULL,
      payload       TEXT,
      created_at    TEXT    NOT NULL,
      claimed_at    TEXT,
      completed_at  TEXT,
      error_message TEXT
    );
  `);

  // Migrations: add new optional columns if they don't exist yet
  const existingCols = db.prepare(`PRAGMA table_info(submissions)`).all().map(r => r.name);

  const migrations = [
    ['surname',            'ALTER TABLE submissions ADD COLUMN surname       TEXT NOT NULL DEFAULT \'\''],
    ['birth_date',         'ALTER TABLE submissions ADD COLUMN birth_date    TEXT NOT NULL DEFAULT \'1900-01-01\''],
    ['phone',              'ALTER TABLE submissions ADD COLUMN phone         TEXT'],
    ['postal_code',        'ALTER TABLE submissions ADD COLUMN postal_code   TEXT'],
    ['country',            'ALTER TABLE submissions ADD COLUMN country       TEXT'],
    ['city',               'ALTER TABLE submissions ADD COLUMN city          TEXT'],
    ['newsletter',         'ALTER TABLE submissions ADD COLUMN newsletter    INTEGER NOT NULL DEFAULT 0'],
    ['newsletter_langs',   'ALTER TABLE submissions ADD COLUMN newsletter_langs  TEXT'],
    ['newsletter_topics',  'ALTER TABLE submissions ADD COLUMN newsletter_topics TEXT'],
  ];

  for (const [col, sql] of migrations) {
    if (!existingCols.includes(col)) {
      db.exec(sql);
      console.log(`[DB] Migration: added column ${col}`);
    }
  }

  console.log('[DB] Tables ready');
}

module.exports = { initDb };
