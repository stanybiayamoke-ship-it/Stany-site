/* ==========================================================================
   Portfolio — Stany Biaya
   ========================================================================== */
(() => {
  'use strict';

  /* ----------------------------------------------------------------------
     CONFIGURATION — le seul endroit à modifier pour vos coordonnées.
     Laissez une valeur vide ("") tant qu'elle n'est pas prête : le lien
     s'affichera alors comme « À compléter ».
     ---------------------------------------------------------------------- */
  const CONFIG = {
    email: 'stanybiayamoke@gmail.com',        // ex. 'prenom.nom@gmail.com'
    whatsapp: '243991956592',     // format international, chiffres uniquement : indicatif RDC 243 puis le numéro, ex. '243XXXXXXXXX'
    github: '',       // ex. 'https://github.com/votre-utilisateur'
    linkedin: '',     // ex. 'https://www.linkedin.com/in/votre-profil'
    facebook: 'https://www.com/Stany Dev',     // ex. 'https://www.facebook.com/votre.profil'
    formEndpoint: ''  // optionnel : URL Formspree (https://formspree.io/f/xxxxxxx). Vide = ouverture de l'application e-mail (mailto)
  };

  const $ = (selector, ctx = document) => ctx.querySelector(selector);
  const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  /* ---------- Notification (toast) ---------- */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3500);
  }

  /* ---------- Écran de chargement ---------- */
  const loader = $('#loader');
  let loaderHidden = false;
  function hideLoader() {
    if (loaderHidden || !loader) return;
    loaderHidden = true;
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 700);
  }
  window.addEventListener('load', () => setTimeout(hideLoader, 450));
  setTimeout(hideLoader, 3000); // sécurité

  /* ---------- Thème sombre / clair ---------- */
  const themeBtn = $('#theme-toggle');
  const metaTheme = $('meta[name="theme-color"]');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#030a1c' : '#f4f7ff');
  }
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* stockage indisponible */ }
  });

  /* ---------- En-tête et menu mobile ---------- */
  const header = $('#header');
  const navToggle = $('#nav-toggle');
  const navMenu = $('#nav-menu');

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 20);
    $('#to-top').classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    navToggle.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
  navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
  $$('a', navMenu).forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) { setMenu(false); navToggle.focus(); }
  });
  document.addEventListener('click', e => {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) setMenu(false);
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* ---------- Lien actif selon la section visible ---------- */
  const navLinks = $$('.nav-menu a[href^="#"]:not(.nav-cta)');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(section => sectionObserver.observe(section));
  }

  /* ---------- Texte animé du hero ---------- */
  const typedEl = $('#typed');
  const roles = (typedEl.dataset.roles || '').split('|').map(r => r.trim()).filter(Boolean);
  if (roles.length > 1) {
    let roleIndex = 0;
    if (reduceMotion) {
      // Sans animation : on alterne simplement les titres
      setInterval(() => { roleIndex = (roleIndex + 1) % roles.length; typedEl.textContent = roles[roleIndex]; }, 3500);
    } else {
      let charIndex = roles[0].length;
      let deleting = true;
      const tick = () => {
        const current = roles[roleIndex];
        let delay;
        if (deleting) {
          charIndex--;
          delay = 35;
          if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 350; }
        } else {
          charIndex++;
          delay = 75;
          if (charIndex >= current.length) { deleting = true; delay = 1800; }
        }
        typedEl.textContent = roles[roleIndex].slice(0, Math.max(charIndex, 0));
        setTimeout(tick, delay);
      };
      // On laisse d'abord le premier titre affiché quelques secondes
      setTimeout(() => { typedEl.textContent = roles[0]; charIndex = roles[0].length; tick(); }, 2200);
    }
  }

  /* ---------- Animations d'apparition au défilement ---------- */
  // Décalage progressif des cartes d'une même grille
  $$('.grid-stagger').forEach(group => {
    $$('.reveal', group).forEach((el, i) => el.style.setProperty('--d', Math.min(i, 6) * 0.08 + 's'));
  });
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- Barres de niveau (uniquement si data-level est renseigné) ---------- */
  $$('.skill[data-level]').forEach(skill => {
    const level = Number(skill.dataset.level);
    if (Number.isNaN(level)) return;
    const value = Math.max(0, Math.min(100, level));
    const bar = document.createElement('span');
    bar.className = 'skill-bar';
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    bar.setAttribute('aria-valuenow', String(value));
    bar.setAttribute('aria-label', 'Niveau ' + $('.skill-name', skill).textContent);
    const fill = document.createElement('span');
    fill.style.setProperty('--w', value + '%');
    bar.appendChild(fill);
    skill.appendChild(bar);
    bar.style.setProperty('--w', value + '%');
  });

  /* ---------- Filtres de projets ---------- */
  const filterButtons = $$('.filter');
  const projectCards = $$('.project-card');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(b => {
        const on = b === button;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      projectCards.forEach(card => {
        card.hidden = !(filter === 'all' || card.dataset.category === filter);
      });
    });
  });

  /* ---------- Halo lumineux qui suit le pointeur sur les cartes ---------- */
  $$('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  /* ---------- Photo de profil : repli si l'image est introuvable ---------- */
  const profileImg = $('#profile-img');
  const photoFrame = $('.photo-frame');
  const showPhotoFallback = () => photoFrame.classList.add('no-photo');
  profileImg.addEventListener('error', showPhotoFallback);
  if (profileImg.complete && profileImg.naturalWidth === 0) showPhotoFallback();

  /* ---------- Coordonnées et réseaux sociaux (depuis CONFIG) ---------- */
  const digits = value => value.replace(/\D/g, '');
  const shortUrl = value => value.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const builders = {
    email: v => ({ href: 'mailto:' + v, text: v, external: false }),
    whatsapp: v => ({ href: 'https://wa.me/' + digits(v), text: '+' + digits(v), external: true }),
    github: v => ({ href: v, text: shortUrl(v), external: true }),
    linkedin: v => ({ href: v, text: shortUrl(v), external: true }),
    facebook: v => ({ href: v, text: shortUrl(v), external: true })
  };

  function markPending(el, message) {
    el.classList.add('is-pending');
    el.setAttribute('aria-disabled', 'true');
    el.dataset.pendingMessage = message;
    el.setAttribute('title', 'À compléter');
  }

  $$('[data-config]').forEach(el => {
    const key = el.dataset.config;
    const value = (CONFIG[key] || '').trim();
    if (!value) {
      markPending(el, 'Contact à renseigner dans assets/js/script.js (objet CONFIG).');
      return;
    }
    const result = builders[key](value);
    el.setAttribute('href', result.href);
    if (result.external) { el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener noreferrer'); }
    const valueEl = $('.contact-value', el);
    if (valueEl) valueEl.textContent = result.text;
  });

  // Liens de projets : href="#" = non renseigné
  $$('.project-link').forEach(link => {
    const href = (link.getAttribute('href') || '').trim();
    if (href === '' || href === '#') {
      markPending(link, 'Lien du projet à renseigner dans index.html.');
    } else {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // Un lien « à compléter » n'envoie nulle part : il explique ce qu'il faut faire
  document.addEventListener('click', e => {
    const pending = e.target.closest('a.is-pending');
    if (pending) {
      e.preventDefault();
      toast(pending.dataset.pendingMessage || 'Lien à compléter.');
    }
  });

  /* ---------- Formulaire de contact ---------- */
  const form = $('#contact-form');
  const statusEl = $('#form-status');
  const submitBtn = $('#cf-submit');

  const rules = {
    name: v => v.trim().length >= 2 || 'Veuillez saisir votre nom (2 caractères minimum).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Veuillez saisir une adresse e-mail valide.',
    subject: v => v.trim().length >= 3 || 'Veuillez indiquer un sujet (3 caractères minimum).',
    message: v => v.trim().length >= 10 || 'Votre message doit contenir au moins 10 caractères.'
  };

  function validateField(input) {
    const result = rules[input.name](input.value);
    const field = input.closest('.field');
    const errorEl = $('#' + input.id + '-error');
    if (result === true) {
      input.removeAttribute('aria-invalid');
      field.classList.remove('invalid');
      errorEl.textContent = '';
      return true;
    }
    input.setAttribute('aria-invalid', 'true');
    field.classList.add('invalid');
    errorEl.textContent = result;
    return false;
  }

  function setStatus(type, message) {
    statusEl.className = 'form-status' + (type ? ' ' + type : '');
    statusEl.textContent = message;
  }

  const fields = $$('input[name], textarea[name]', form).filter(el => rules[el.name]);
  fields.forEach(input => {
    input.addEventListener('blur', () => { if (input.value !== '') validateField(input); });
    input.addEventListener('input', () => { if (input.closest('.field').classList.contains('invalid')) validateField(input); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    setStatus('', '');

    // Anti-spam : le champ piège doit rester vide
    if ($('#cf-website').value) return;

    const results = fields.map(validateField);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus();
      setStatus('error', 'Veuillez corriger les champs indiqués.');
      return;
    }

    const data = {
      name: $('#cf-name').value.trim(),
      email: $('#cf-email').value.trim(),
      subject: $('#cf-subject').value.trim(),
      message: $('#cf-message').value.trim()
    };

    // Option A : service externe (Formspree)
    if (CONFIG.formEndpoint) {
      submitBtn.disabled = true;
      setStatus('', 'Envoi en cours…');
      try {
        const response = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        form.reset();
        setStatus('success', 'Merci ! Votre message a bien été envoyé.');
      } catch (err) {
        setStatus('error', "L'envoi a échoué. Réessayez plus tard ou contactez-moi directement par e-mail ou WhatsApp.");
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    // Option B : ouverture de l'application e-mail (mailto)
    if (!CONFIG.email) {
      setStatus('error', "L'adresse e-mail de réception n'est pas encore configurée (voir CONFIG dans assets/js/script.js).");
      return;
    }
    const body = 'Nom : ' + data.name + '\nE-mail : ' + data.email + '\n\n' + data.message;
    window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(data.subject) + '&body=' + encodeURIComponent(body);
    setStatus('success', "Votre application de messagerie s'ouvre : il ne reste qu'à envoyer le message.");
  });

  /* ---------- Retour en haut ---------- */
  $('#to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Année du pied de page ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
