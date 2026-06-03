const { getDb } = require('../db/database');

const MAX_LIMIT = 500;
const DEFAULT_LIMIT = 100;

function listSubmissions({ afterId, limit, from, to }) {
  const db = getDb();

  const n = Math.min(Math.max(parseInt(limit, 10) || DEFAULT_LIMIT, 1), MAX_LIMIT);

  const conditions = [];
  const params = [];

  if (afterId != null) {
    conditions.push('id > ?');
    params.push(parseInt(afterId, 10));
  }
  if (from) {
    conditions.push('created_at >= ?');
    params.push(from);
  }
  if (to) {
    conditions.push('created_at <= ?');
    params.push(to);
  }

  const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';
  params.push(n);

  const rows = db.prepare(
    `SELECT id, name, surname, birth_date, email,
            phone, postal_code, country, city,
            newsletter, newsletter_langs, newsletter_topics,
            privacy_accepted, created_at
     FROM submissions
     ${where}
     ORDER BY id ASC
     LIMIT ?`
  ).all(...params);

  const items = rows.map(r => ({
    id:                r.id,
    name:              r.name,
    surname:           r.surname,
    birth_date:        r.birth_date,
    email:             r.email,
    phone:             r.phone             ?? null,
    postal_code:       r.postal_code       ?? null,
    country:           r.country           ?? null,
    city:              r.city              ?? null,
    newsletter:        r.newsletter === 1,
    newsletter_langs:  r.newsletter_langs  ? JSON.parse(r.newsletter_langs)  : [],
    newsletter_topics: r.newsletter_topics ? JSON.parse(r.newsletter_topics) : [],
    privacy_accepted:  r.privacy_accepted  === 1,
    created_at:        r.created_at,
  }));

  const nextAfterId = items.length === n ? items[items.length - 1].id : null;

  return { items, nextAfterId };
}

module.exports = { listSubmissions };
