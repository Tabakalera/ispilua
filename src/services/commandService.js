const { getDb } = require('../db/database');

function createBluetoothCommand(seconds = 60) {
  const db = getDb();

  db.prepare(`
    UPDATE commands SET status = 'superseded'
    WHERE type = 'ACTIVATE_BLUETOOTH' AND status = 'pending'
  `).run();

  const result = db.prepare(`
    INSERT INTO commands (type, status, payload, created_at)
    VALUES ('ACTIVATE_BLUETOOTH', 'pending', ?, ?)
  `).run(JSON.stringify({ seconds }), new Date().toISOString());

  return result.lastInsertRowid;
}

function claimNextCommand() {
  const db = getDb();

  const command = db.prepare(`
    SELECT * FROM commands
    WHERE status = 'pending'
    ORDER BY created_at DESC
    LIMIT 1
  `).get();

  if (!command) return null;

  db.prepare(`
    UPDATE commands SET status = 'claimed', claimed_at = ?
    WHERE id = ?
  `).run(new Date().toISOString(), command.id);

  return {
    id: command.id,
    type: command.type,
    payload: JSON.parse(command.payload || '{}'),
  };
}

function completeCommand(id) {
  const db = getDb();
  const result = db.prepare(`
    UPDATE commands SET status = 'completed', completed_at = ?
    WHERE id = ?
  `).run(new Date().toISOString(), id);
  return result.changes > 0;
}

function errorCommand(id, errorMessage) {
  const db = getDb();
  const result = db.prepare(`
    UPDATE commands SET status = 'error', error_message = ?
    WHERE id = ?
  `).run(errorMessage || 'Unknown error', id);
  return result.changes > 0;
}

module.exports = { createBluetoothCommand, claimNextCommand, completeCommand, errorCommand };
