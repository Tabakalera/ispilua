const { getDb } = require('../db/database');

function saveSubmission({
  name, surname, birthDate, email, privacyAccepted,
  phone, postalCode, country, city,
  newsletter, newsletterLangs, newsletterTopics,
  ipAddress, userAgent,
}) {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO submissions (
      name, surname, birth_date, email, privacy_accepted,
      phone, postal_code, country, city,
      newsletter, newsletter_langs, newsletter_topics,
      created_at, ip_address, user_agent
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    name,
    surname,
    birthDate,
    email,
    privacyAccepted ? 1 : 0,
    phone        || null,
    postalCode   || null,
    country      || null,
    city         || null,
    newsletter   ? 1 : 0,
    newsletterLangs  && newsletterLangs.length  ? JSON.stringify(newsletterLangs)  : null,
    newsletterTopics && newsletterTopics.length ? JSON.stringify(newsletterTopics) : null,
    new Date().toISOString(),
    ipAddress || null,
    userAgent || null
  );
  return result.lastInsertRowid;
}

module.exports = { saveSubmission };
