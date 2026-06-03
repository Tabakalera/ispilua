(function () {
  "use strict";

  // URL de la política de privacidad — modifica este valor para apuntar a la página correcta
  var PRIVACY_POLICY_URL = '/politica-de-privacidad';

  var COUNTRIES = [
    { code: "ES", es: "España",          eu: "Espainia",       en: "Spain" },
    { code: "FR", es: "Francia",         eu: "Frantzia",       en: "France" },
    { code: "PT", es: "Portugal",        eu: "Portugal",       en: "Portugal" },
    { code: "IT", es: "Italia",          eu: "Italia",         en: "Italy" },
    { code: "DE", es: "Alemania",        eu: "Alemania",       en: "Germany" },
    { code: "GB", es: "Reino Unido",     eu: "Erresuma Batua", en: "United Kingdom" },
    { code: "IE", es: "Irlanda",         eu: "Irlanda",        en: "Ireland" },
    { code: "NL", es: "Países Bajos",    eu: "Herbehereak",    en: "Netherlands" },
    { code: "BE", es: "Bélgica",         eu: "Belgika",        en: "Belgium" },
    { code: "CH", es: "Suiza",           eu: "Suitza",         en: "Switzerland" },
    { code: "AT", es: "Austria",         eu: "Austria",        en: "Austria" },
    { code: "SE", es: "Suecia",          eu: "Suedia",         en: "Sweden" },
    { code: "NO", es: "Noruega",         eu: "Norvegia",       en: "Norway" },
    { code: "DK", es: "Dinamarca",       eu: "Danimarka",      en: "Denmark" },
    { code: "FI", es: "Finlandia",       eu: "Finlandia",      en: "Finland" },
    { code: "PL", es: "Polonia",         eu: "Polonia",        en: "Poland" },
    { code: "CZ", es: "República Checa", eu: "Txekia",         en: "Czech Republic" },
    { code: "RO", es: "Rumanía",         eu: "Errumania",      en: "Romania" },
    { code: "HU", es: "Hungría",         eu: "Hungaria",       en: "Hungary" },
    { code: "GR", es: "Grecia",          eu: "Grezia",         en: "Greece" },
    { code: "TR", es: "Turquía",         eu: "Turkia",         en: "Turkey" },
    { code: "RU", es: "Rusia",           eu: "Errusia",        en: "Russia" },
    { code: "UA", es: "Ucrania",         eu: "Ukraina",        en: "Ukraine" },
    { code: "US", es: "Estados Unidos",  eu: "Estatu Batuak",  en: "United States" },
    { code: "CA", es: "Canadá",          eu: "Kanada",         en: "Canada" },
    { code: "MX", es: "México",          eu: "Mexiko",         en: "Mexico" },
    { code: "AR", es: "Argentina",       eu: "Argentina",      en: "Argentina" },
    { code: "CL", es: "Chile",           eu: "Txile",          en: "Chile" },
    { code: "CO", es: "Colombia",        eu: "Kolonbia",       en: "Colombia" },
    { code: "PE", es: "Perú",            eu: "Peru",           en: "Peru" },
    { code: "VE", es: "Venezuela",       eu: "Venezuela",      en: "Venezuela" },
    { code: "EC", es: "Ecuador",         eu: "Ekuador",        en: "Ecuador" },
    { code: "UY", es: "Uruguay",         eu: "Uruguai",        en: "Uruguay" },
    { code: "BO", es: "Bolivia",         eu: "Bolivia",        en: "Bolivia" },
    { code: "PY", es: "Paraguay",        eu: "Paraguai",       en: "Paraguay" },
    { code: "CU", es: "Cuba",            eu: "Kuba",           en: "Cuba" },
    { code: "BR", es: "Brasil",          eu: "Brasil",         en: "Brazil" },
    { code: "MA", es: "Marruecos",       eu: "Maroko",         en: "Morocco" },
    { code: "DZ", es: "Argelia",         eu: "Aljeria",        en: "Algeria" },
    { code: "EG", es: "Egipto",          eu: "Egipto",         en: "Egypt" },
    { code: "NG", es: "Nigeria",         eu: "Nigeria",        en: "Nigeria" },
    { code: "ZA", es: "Sudáfrica",       eu: "Hegoafrika",     en: "South Africa" },
    { code: "SN", es: "Senegal",         eu: "Senegal",        en: "Senegal" },
    { code: "CN", es: "China",           eu: "Txina",          en: "China" },
    { code: "JP", es: "Japón",           eu: "Japonia",        en: "Japan" },
    { code: "KR", es: "Corea del Sur",   eu: "Hego Korea",     en: "South Korea" },
    { code: "IN", es: "India",           eu: "India",          en: "India" },
    { code: "PK", es: "Pakistan",        eu: "Pakistan",       en: "Pakistan" },
    { code: "BD", es: "Bangladés",       eu: "Bangladesh",     en: "Bangladesh" },
    { code: "PH", es: "Filipinas",       eu: "Filipinak",      en: "Philippines" },
    { code: "ID", es: "Indonesia",       eu: "Indonesia",      en: "Indonesia" },
    { code: "AU", es: "Australia",       eu: "Australia",      en: "Australia" },
    { code: "NZ", es: "Nueva Zelanda",   eu: "Zelanda Berria", en: "New Zealand" }
  ];

  var T = {
    es: {
      title:"Ispilua",
      subtitle:"Rellena el formulario para activar la conexión Bluetooth con el espejo.",
      labelEmail:"Correo electrónico", labelName:"Nombre", labelSurname:"Apellido",
      labelBirthDate:"Fecha de nacimiento", labelPhone:"Teléfono", labelPostalCode:"Código postal",
      labelCountry:"País", labelCity:"Ciudad",
      placeholderName:"Nombre", placeholderSurname:"Apellido", placeholderPhone:"+34 600 000 000",
      placeholderPostalCode:"01000", placeholderCity:"Ciudad",
      placeholderCountry:"Selecciona un país",
      newsletterQuestion:"¿Quieres recibir nuestra newsletter?",
      newsletterLangLabel:"Idioma preferido", newsletterTopicsLabel:"Temáticas de interés",
      topicGeneral:"General", topicKamaleoiak:"Kamaleoiak gara! Infantil y Familias", topicArte:"Arte y pensamiento",
      yes:"Sí", no:"No",
      privacyLabel:"Acepto la <a href=\"" + PRIVACY_POLICY_URL + "\" target=\"_blank\" rel=\"noopener\">política de privacidad</a> y el tratamiento de mis datos para esta actividad.",
      requiredNote:"Campos obligatorios",
      btnActivate:"Activar Bluetooth", btnSending:"Enviando",
      successTitle:"Datos enviados correctamente",
      successText:"Ahora abre los ajustes de Bluetooth de tu móvil y conéctate a <strong>Ispilua</strong>.<br>El espejo estará visible durante 60 segundos.",
      countdownLabel:"segundos restantes",
      expiredText:"La ventana de conexión ha finalizado. Si no has llegado a conectarte, vuelve a enviar el formulario para activar de nuevo el Bluetooth.",
      btnRetry:"Volver a intentarlo",
      errEmailRequired:"El correo electrónico es obligatorio.",
      errEmailInvalid:"El formato del correo electrónico no es válido.",
      errNameRequired:"El nombre es obligatorio.", errSurnameRequired:"El apellido es obligatorio.",
      errBirthDateRequired:"La fecha de nacimiento es obligatoria.",
      errBirthDateFuture:"La fecha de nacimiento no puede ser futura.",
      errBirthDateInvalid:"La fecha de nacimiento no es válida.",
      errNewsletter:"Indica si quieres recibir la newsletter.",
      errNewsletterLang:"Elige al menos un idioma para la newsletter.",
      errPrivacy:"Debes aceptar la política de privacidad.",
      errServer:"Error al enviar los datos. Inténtalo de nuevo.",
      errNetwork:"No se ha podido conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo."
    },
    eu: {
      title:"Ispilua",
      subtitle:"Bete inprimakia ispiluko Bluetooth konexioa aktibatzeko.",
      labelEmail:"Helbide elektronikoa", labelName:"Izena", labelSurname:"Abizena",
      labelBirthDate:"Jaiotza-data", labelPhone:"Telefonoa", labelPostalCode:"Posta kodea",
      labelCountry:"Herrialdea", labelCity:"Hiria",
      placeholderName:"Izena", placeholderSurname:"Abizena", placeholderPhone:"+34 600 000 000",
      placeholderPostalCode:"01000", placeholderCity:"Hiria",
      placeholderCountry:"Aukeratu herrialdea",
      newsletterQuestion:"Gure newsletterra jaso nahi duzu?",
      newsletterLangLabel:"Hizkuntza nagusia", newsletterTopicsLabel:"Intereseko gaiak",
      topicGeneral:"Orokorra", topicKamaleoiak:"Kamaleoiak gara! Haur eta Familiak", topicArte:"Artea eta pentsamendua",
      yes:"Bai", no:"Ez",
      privacyLabel:"Onartzen dut <a href=\"" + PRIVACY_POLICY_URL + "\" target=\"_blank\" rel=\"noopener\">pribazitate politika</a> eta nire datuen tratamendua jarduera honetarako.",
      requiredNote:"Nahitaezko eremuak",
      btnActivate:"Bluetooth aktibatu", btnSending:"Bidaltzen",
      successTitle:"Datuak behar bezala bidali dira!",
      successText:"Ireki telefonoaren Bluetooth ezarpenak eta konektatu <strong>Ispilua</strong> gailura.<br>Ispilua 60 segundoz ikusgai egongo da.",
      countdownLabel:"segundo geratzen dira",
      expiredText:"Konexio leihoa amaitu da. Konektatu ez bazara, bidali inprimakia berriro Bluetooth aktibatzeko.",
      btnRetry:"Berriro saiatu",
      errEmailRequired:"Helbide elektronikoa derrigorrezkoa da.",
      errEmailInvalid:"Helbide elektronikoaren formatua ez da egokia.",
      errNameRequired:"Izena derrigorrezkoa da.", errSurnameRequired:"Abizena derrigorrezkoa da.",
      errBirthDateRequired:"Jaiotza-data derrigorrezkoa da.",
      errBirthDateFuture:"Jaiotza-data ezin da etorkizunekoa izan.",
      errBirthDateInvalid:"Jaiotza-data ez da egokia.",
      errNewsletter:"Adierazi newsletter jaso nahi duzun ala ez.",
      errNewsletterLang:"Hautatu gutxienez hizkuntza bat newsletter-erako.",
      errPrivacy:"Pribazitate politika onartu behar duzu.",
      errServer:"Errorea datuak bidaltzean. Saiatu berriro.",
      errNetwork:"Ezin izan da zerbitzarira konektatu. Egiaztatu zure konexioa eta saiatu berriro."
    },
    en: {
      title:"Ispilua",
      subtitle:"Fill in the form to activate the Bluetooth connection with the mirror.",
      labelEmail:"Email address", labelName:"First name", labelSurname:"Last name",
      labelBirthDate:"Date of birth", labelPhone:"Phone", labelPostalCode:"Postal code",
      labelCountry:"Country", labelCity:"City",
      placeholderName:"First name", placeholderSurname:"Last name", placeholderPhone:"+34 600 000 000",
      placeholderPostalCode:"01000", placeholderCity:"City",
      placeholderCountry:"Select a country",
      newsletterQuestion:"Would you like to receive our newsletter?",
      newsletterLangLabel:"Preferred language", newsletterTopicsLabel:"Topics of interest",
      topicGeneral:"General", topicKamaleoiak:"Kamaleoiak gara! Children and Families", topicArte:"Art and Thought",
      yes:"Yes", no:"No",
      privacyLabel:"I accept the <a href=\"" + PRIVACY_POLICY_URL + "\" target=\"_blank\" rel=\"noopener\">privacy policy</a> and the processing of my data for this activity.",
      requiredNote:"Required fields",
      btnActivate:"Activate Bluetooth", btnSending:"Sending",
      successTitle:"Data sent successfully!",
      successText:"Now open your phone Bluetooth settings and connect to <strong>Ispilua</strong>.<br>The mirror will be visible for 60 seconds.",
      countdownLabel:"seconds remaining",
      expiredText:"The connection window has ended. If you did not manage to connect, submit the form again to reactivate Bluetooth.",
      btnRetry:"Try again",
      errEmailRequired:"Email address is required.",
      errEmailInvalid:"The email address format is not valid.",
      errNameRequired:"First name is required.", errSurnameRequired:"Last name is required.",
      errBirthDateRequired:"Date of birth is required.",
      errBirthDateFuture:"Date of birth cannot be in the future.",
      errBirthDateInvalid:"Date of birth is not valid.",
      errNewsletter:"Please indicate whether you want to receive the newsletter.",
      errNewsletterLang:"Choose at least one language for the newsletter.",
      errPrivacy:"You must accept the privacy policy.",
      errServer:"Error submitting data. Please try again.",
      errNetwork:"Could not connect to the server. Check your connection and try again."
    }
  };

  var currentLang = "es";

  function t(key) {
    return (T[currentLang] && T[currentLang][key]) || T.es[key] || key;
  }

  function populateCountries() {
    var sel = document.getElementById("country");
    var saved = sel.value;
    while (sel.options.length > 1) sel.remove(1);
    var lk = currentLang === "en" ? "en" : currentLang === "eu" ? "eu" : "es";
    COUNTRIES.forEach(function(c) {
      var o = document.createElement("option");
      o.value = c.code;
      o.textContent = c[lk];
      sel.appendChild(o);
    });
    if (saved) sel.value = saved;
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function(el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function(el) {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el) {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    var s = document.getElementById("country");
    if (s && s.options[0]) s.options[0].textContent = t("placeholderCountry");
    document.documentElement.lang = currentLang;
    populateCountries();
    renderSubmitBtn(false);
  }

  function setLang(lang) {
    currentLang = lang;
    document.querySelectorAll(".lang-btn").forEach(function(b) {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    applyTranslations();
  }

  var form         = document.getElementById("main-form");
  var formPanel    = document.getElementById("form-panel");
  var successPanel = document.getElementById("success-panel");
  var submitBtn    = document.getElementById("submit-btn");
  var globalError  = document.getElementById("global-error");
  var retryBtn     = document.getElementById("retry-btn");
  var nlYes        = document.getElementById("nl-yes");
  var nlNo         = document.getElementById("nl-no");
  var nlOptions    = document.getElementById("newsletter-options");
  var arc          = document.getElementById("countdown-arc");
  var cNum         = document.getElementById("countdown-number");
  var expText      = document.getElementById("expired-text");
  var cdWrap       = document.querySelector(".countdown-wrap");
  var successText  = document.getElementById("success-text");

  var TOTAL = 60;
  var CIRC  = 2 * Math.PI * 40;
  var timer = null;
  var wantsNL = null; // null = no elegido aún

  arc.style.strokeDasharray  = CIRC;
  arc.style.strokeDashoffset = 0;

  document.getElementById("birthDate").max = new Date().toISOString().split("T")[0];

  var BTSVG = "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\""
    + " stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">"
    + "<polyline points=\"6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5\"></polyline></svg>";

  function renderSubmitBtn(sending) {
    submitBtn.innerHTML = sending
      ? t("btnSending")
      : BTSVG + " <span data-i18n=\"btnActivate\">" + t("btnActivate") + "</span>";
  }

  document.querySelectorAll(".lang-btn").forEach(function(b) {
    b.addEventListener("click", function() { setLang(b.dataset.lang); });
  });

  function setNL(v) {
    wantsNL = v;
    nlYes.classList.toggle("active", v === true);
    nlNo.classList.toggle("active", v === false);
    nlOptions.classList.toggle("hidden", v !== true);
    clearE("newsletter");
    // Pre-check "General" when opting in; uncheck all when opting out or reset
    var generalCb = form.querySelector("input[name=\"newsletterTopics\"][value=\"general\"]");
    if (generalCb) generalCb.checked = (v === true);
  }
  nlYes.addEventListener("click", function() { setNL(true); });
  nlNo.addEventListener("click",  function() { setNL(false); });

  function showE(id, msg) {
    var e = document.getElementById(id + "-error");
    var i = document.getElementById(id);
    if (e) { e.textContent = msg; e.classList.add("visible"); }
    if (i) i.classList.add("input-error");
  }
  function clearE(id) {
    var e = document.getElementById(id + "-error");
    var i = document.getElementById(id);
    if (e) { e.textContent = ""; e.classList.remove("visible"); }
    if (i) i.classList.remove("input-error");
  }
  function clearAll() {
    ["email","name","surname","birthDate","newsletter","newsletterLang","privacy"].forEach(clearE);
    globalError.textContent = "";
    globalError.classList.remove("visible");
  }

  var EMAILRE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate(d) {
    var ok = true;
    if (!d.email || !EMAILRE.test(d.email.trim())) {
      showE("email", (d.email && d.email.trim().length > 0) ? t("errEmailInvalid") : t("errEmailRequired"));
      ok = false;
    } else clearE("email");

    if (!d.name || !d.name.trim()) { showE("name", t("errNameRequired")); ok = false; } else clearE("name");
    if (!d.surname || !d.surname.trim()) { showE("surname", t("errSurnameRequired")); ok = false; } else clearE("surname");

    if (!d.birthDate) {
      showE("birthDate", t("errBirthDateRequired")); ok = false;
    } else {
      var bd = new Date(d.birthDate);
      if (isNaN(bd.getTime())) { showE("birthDate", t("errBirthDateInvalid")); ok = false; }
      else if (bd > new Date()) { showE("birthDate", t("errBirthDateFuture")); ok = false; }
      else clearE("birthDate");
    }

    if (d.newsletter === null) { showE("newsletter", t("errNewsletter")); ok = false; } else clearE("newsletter");

    if (d.newsletter === true && d.newsletterLangs.length === 0) {
      showE("newsletterLang", t("errNewsletterLang")); ok = false;
    } else { clearE("newsletterLang"); }

    if (!d.privacy) { showE("privacy", t("errPrivacy")); ok = false; } else clearE("privacy");
    return ok;
  }

  function startCD(secs) {
    var rem = secs;
    cdWrap.style.display = "";
    successText.style.display = "";
    cNum.textContent = rem;
    arc.style.strokeDashoffset = 0;
    expText.classList.remove("visible");
    retryBtn.style.display = "none";
    timer = setInterval(function() {
      rem--;
      cNum.textContent = rem;
      arc.style.strokeDashoffset = CIRC * (1 - rem / secs);
      if (rem <= 0) {
        clearInterval(timer); timer = null;
        cdWrap.style.display = "none";
        successText.style.display = "none";
        expText.textContent = t("expiredText");
        expText.classList.add("visible");
        var sp = retryBtn.querySelector("[data-i18n]");
        if (sp) sp.textContent = t("btnRetry");
        retryBtn.style.display = "flex";
      }
    }, 1000);
  }

  function stopCD() { if (timer) { clearInterval(timer); timer = null; } }

  function getChecked(name) {
    return Array.from(form.querySelectorAll("input[name=\"" + name + "\"]:checked"))
      .map(function(el) { return el.value; });
  }

  form.addEventListener("submit", async function(e) {
    e.preventDefault();
    clearAll();

    var d = {
      email:            document.getElementById("email").value,
      name:             document.getElementById("name").value,
      surname:          document.getElementById("surname").value,
      birthDate:        document.getElementById("birthDate").value,
      privacy:          document.getElementById("privacy").checked,
      phone:            document.getElementById("phone").value.trim()       || null,
      postalCode:       document.getElementById("postalCode").value.trim()  || null,
      country:          document.getElementById("country").value            || null,
      city:             document.getElementById("city").value.trim()        || null,
      newsletter:       wantsNL,
      newsletterLangs:  wantsNL === true ? getChecked("newsletterLangs")  : [],
      newsletterTopics: wantsNL === true ? getChecked("newsletterTopics") : []
    };

    if (!validate(d)) return;

    submitBtn.disabled = true;
    renderSubmitBtn(true);

    try {
      var res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email:            d.email.trim().toLowerCase(),
          name:             d.name.trim(),
          surname:          d.surname.trim(),
          birthDate:        d.birthDate,
          privacyAccepted:  d.privacy,
          phone:            d.phone,
          postalCode:       d.postalCode,
          country:          d.country,
          city:             d.city,
          newsletter:       d.newsletter === true,
          newsletterLangs:  d.newsletterLangs,
          newsletterTopics: d.newsletterTopics
        })
      });
      var r = await res.json();
      if (r.ok) {
        formPanel.classList.add("hidden");
        successPanel.classList.add("visible");
        startCD(r.bluetoothWindowSeconds || TOTAL);
      } else {
        showGE(r.error || t("errServer"));
      }
    } catch (err) {
      showGE(t("errNetwork"));
    } finally {
      submitBtn.disabled = false;
      renderSubmitBtn(false);
    }
  });

  function showGE(msg) {
    globalError.textContent = msg;
    globalError.classList.add("visible");
  }

  retryBtn.addEventListener("click", function() {
    stopCD();
    successPanel.classList.remove("visible");
    formPanel.classList.remove("hidden");
    form.reset();
    clearAll();
    setNL(null);
    cdWrap.style.display = "";
    successText.style.display = "";
    arc.style.strokeDashoffset = 0;
    cNum.textContent = TOTAL;
    expText.classList.remove("visible");
    retryBtn.style.display = "none";
  });

  ["email","name","surname","birthDate"].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", function() { clearE(id); });
  });
  document.getElementById("privacy").addEventListener("change", function() { clearE("privacy"); });
  form.querySelectorAll("input[name=\"newsletterLangs\"]").forEach(function(cb) {
    cb.addEventListener("change", function() { clearE("newsletterLang"); });
  });

  applyTranslations();
  setNL(null);

})();
