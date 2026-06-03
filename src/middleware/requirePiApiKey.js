function requirePiApiKey(req, res, next) {
  const key = req.headers['x-api-key'];
  if (!key || key !== process.env.PI_API_KEY) {
    return res.status(401).json({ ok: false, error: 'API key inválida o ausente.' });
  }
  next();
}

module.exports = requirePiApiKey;
