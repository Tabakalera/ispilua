const express = require('express');
const router = express.Router();
const requirePiApiKey = require('../middleware/requirePiApiKey');
const { claimNextCommand, completeCommand, errorCommand } = require('../services/commandService');

router.use(requirePiApiKey);

router.get('/next-command', (req, res, next) => {
  try {
    const command = claimNextCommand();
    console.log(command
      ? `[PI] Command claimed: id=${command.id} type=${command.type}`
      : '[PI] No pending commands'
    );
    return res.json({ ok: true, command: command || null });
  } catch (err) {
    next(err);
  }
});

router.post('/command/:id/complete', (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ ok: false, error: 'ID inválido.' });

    const updated = completeCommand(id);
    if (!updated) return res.status(404).json({ ok: false, error: 'Orden no encontrada.' });

    console.log(`[PI] Command completed: id=${id}`);
    return res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.post('/command/:id/error', (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ ok: false, error: 'ID inválido.' });

    const { error } = req.body;
    const updated = errorCommand(id, error);
    if (!updated) return res.status(404).json({ ok: false, error: 'Orden no encontrada.' });

    console.log(`[PI] Command error: id=${id} msg=${error}`);
    return res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
