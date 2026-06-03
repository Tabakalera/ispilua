const EMAIL_RE    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE     = /^\d{4}-\d{2}-\d{2}$/;

function validateSubmission({
  name, surname, birthDate, email, privacyAccepted,
  phone, postalCode, country, city,
  newsletter, newsletterLangs, newsletterTopics,
}) {
  // ── Required ──────────────────────────────────────────
  if (!email || typeof email !== 'string' || email.trim().length === 0)
    return 'El correo electrónico es obligatorio.';
  if (!EMAIL_RE.test(email.trim()))
    return 'El formato del correo electrónico no es válido.';
  if (email.trim().length > 254)
    return 'El correo electrónico no puede superar los 254 caracteres.';

  if (!name || typeof name !== 'string' || name.trim().length === 0)
    return 'El nombre es obligatorio.';
  if (name.trim().length > 100)
    return 'El nombre no puede superar los 100 caracteres.';

  if (!surname || typeof surname !== 'string' || surname.trim().length === 0)
    return 'El apellido es obligatorio.';
  if (surname.trim().length > 100)
    return 'El apellido no puede superar los 100 caracteres.';

  if (!birthDate || typeof birthDate !== 'string' || !DATE_RE.test(birthDate))
    return 'La fecha de nacimiento es obligatoria (formato AAAA-MM-DD).';
  const bd = new Date(birthDate);
  if (isNaN(bd.getTime()))
    return 'La fecha de nacimiento no es válida.';
  const today = new Date();
  const minDate = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());
  if (bd > today)
    return 'La fecha de nacimiento no puede ser futura.';
  if (bd < minDate)
    return 'La fecha de nacimiento no es válida.';

  if (!privacyAccepted)
    return 'Debes aceptar la política de privacidad.';

  // ── Optional ──────────────────────────────────────────
  if (phone && phone.length > 30)
    return 'El teléfono no puede superar los 30 caracteres.';
  if (postalCode && postalCode.length > 20)
    return 'El código postal no puede superar los 20 caracteres.';
  if (country && country.length > 100)
    return 'El país no puede superar los 100 caracteres.';
  if (city && city.length > 100)
    return 'La ciudad no puede superar los 100 caracteres.';

  // ── Newsletter ────────────────────────────────────────
  const wantsNewsletter = newsletter === true || newsletter === 1;
  if (wantsNewsletter) {
    const validTopics = ['general', 'mediala', 'kamaleoiak', 'arte'];
    if (newsletterTopics && Array.isArray(newsletterTopics)) {
      for (const t of newsletterTopics) {
        if (!validTopics.includes(t))
          return `Temática de newsletter no válida: ${t}`;
      }
    }
    const validLangs = ['eu', 'es'];
    if (newsletterLangs && Array.isArray(newsletterLangs)) {
      for (const l of newsletterLangs) {
        if (!validLangs.includes(l))
          return `Idioma de newsletter no válido: ${l}`;
      }
    }
  }

  return null;
}

module.exports = { validateSubmission };
