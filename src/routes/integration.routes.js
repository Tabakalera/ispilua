const express = require('express');
const router = express.Router();
const requireIntegrationApiKey = require('../middleware/requireIntegrationApiKey');
const { listSubmissions } = require('../services/integrationService');

router.use(requireIntegrationApiKey);

router.get('/submissions', (req, res, next) => {
  try {
    const { after_id, limit, from, to } = req.query;
    const { items, nextAfterId } = listSubmissions({ afterId: after_id, limit, from, to });

    console.log(`[INTEGRATION] GET /submissions count=${items.length} after_id=${after_id ?? '-'}`);

    return res.json({ ok: true, items, next_after_id: nextAfterId });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
