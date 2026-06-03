const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { validateSubmission } = require('../validators/submissionValidator');
const { saveSubmission } = require('../services/submissionService');
const { createBluetoothCommand } = require('../services/commandService');

const submissionLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Demasiadas solicitudes. Espera un momento e inténtalo de nuevo.' },
});

router.post('/submissions', submissionLimiter, (req, res, next) => {
  try {
    const {
      name, surname, birthDate, email, privacyAccepted,
      phone, postalCode, country, city,
      newsletter, newsletterLangs, newsletterTopics,
    } = req.body;

    const validationError = validateSubmission({
      name, surname, birthDate, email, privacyAccepted,
      phone, postalCode, country, city,
      newsletter, newsletterLangs, newsletterTopics,
    });
    if (validationError) {
      return res.status(400).json({ ok: false, error: validationError });
    }

    const ipAddress = req.headers['x-forwarded-for']?.split(',')[0].trim() || req.socket.remoteAddress;
    const userAgent = req.headers['user-agent'] || null;

    saveSubmission({
      name:            name.trim(),
      surname:         surname.trim(),
      birthDate,
      email:           email.trim().toLowerCase(),
      privacyAccepted,
      phone:           phone      ? phone.trim()      : null,
      postalCode:      postalCode ? postalCode.trim()  : null,
      country:         country    ? country.trim()     : null,
      city:            city       ? city.trim()        : null,
      newsletter:      !!newsletter,
      newsletterLangs:  Array.isArray(newsletterLangs)  ? newsletterLangs  : [],
      newsletterTopics: Array.isArray(newsletterTopics) ? newsletterTopics : [],
      ipAddress,
      userAgent,
    });

    createBluetoothCommand(60);

    console.log(`[SUBMISSION] name=${name.trim()} ${surname.trim()} email=${email.trim()} ip=${ipAddress}`);

    return res.json({
      ok: true,
      message: 'Datos enviados correctamente',
      bluetoothWindowSeconds: 60,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
