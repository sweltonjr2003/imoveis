document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const modal = document.getElementById('contato-modal');
  const modalDialog = modal.querySelector('.modal-dialog');
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  const propertyInput = document.getElementById('contact-property');
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');
  const openButtons = document.querySelectorAll('.js-open-contact');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  let lastFocus = null;

  const setMenu = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    navMenu.classList.toggle('is-open', open);
  };

  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('click', (e) => {
    if (!navMenu.classList.contains('is-open')) return;
    if (navMenu.contains(e.target) || menuToggle.contains(e.target)) return;
    setMenu(false);
  });

  const getFocusable = (container) => [...container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]):not([readonly]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )];

  const openModal = (property) => {
    lastFocus = document.activeElement;
    propertyInput.value = property || 'Consulta geral';
    contactFeedback.textContent = '';
    contactFeedback.className = 'form-feedback';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    const focusTarget = document.getElementById('name');
    setTimeout(() => focusTarget.focus(), 0);
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const property = btn.dataset.property || 'Consulta geral';
      if (btn.tagName === 'A' && btn.getAttribute('href') === '#contato-modal') e.preventDefault();
      setMenu(false);
      openModal(property);
    });
  });

  closeButtons.forEach((btn) => btn.addEventListener('click', closeModal));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('is-open')) { e.preventDefault(); closeModal(); return; }
      if (navMenu.classList.contains('is-open')) { setMenu(false); menuToggle.focus(); }
    }
    if (e.key === 'Tab' && modal.classList.contains('is-open')) {
      const focusable = getFocusable(modalDialog);
      if (!focusable.length) { e.preventDefault(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target || target.classList.contains('modal')) return;
      e.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', href);
    });
  });

  const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactFeedback.textContent = '';
    contactFeedback.className = 'form-feedback';
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const phone = contactForm.phone.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !phone || !message) {
      contactFeedback.textContent = 'Por favor, preencha todos os campos obrigatórios.';
      contactFeedback.classList.add('is-error');
      return;
    }
    if (!isEmail(email)) {
      contactFeedback.textContent = 'Insira um email válido para continuarmos.';
      contactFeedback.classList.add('is-error');
      contactForm.email.focus();
      return;
    }

    contactFeedback.textContent = 'Obrigado pelo seu interesse. Um especialista da Nzinga Imobiliária entrará em contacto em breve.';
    contactFeedback.classList.add('is-success');
    contactForm.reset();
    propertyInput.value = 'Consulta geral';
  });

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    newsletterFeedback.textContent = '';
    newsletterFeedback.className = 'form-feedback';
    const email = document.getElementById('newsletter-email').value;
    if (!email.trim() || !isEmail(email)) {
      newsletterFeedback.textContent = 'Insira um email válido para receber as novidades.';
      newsletterFeedback.classList.add('is-error');
      return;
    }
    newsletterFeedback.textContent = 'Inscrição realizada com sucesso. Em breve receberá novidades selecionadas.';
    newsletterFeedback.classList.add('is-success');
    newsletterForm.reset();
  });
});