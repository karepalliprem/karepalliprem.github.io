/**
 * Personal Portfolio Interactions
 * - Dark / Light theme toggle with localStorage persistence
 * - Accessible mobile navigation drawer
 * - Sticky header scroll styling & active section scrollspy
 * - Subtle scroll-reveal animations
 * - Copy-to-clipboard email helper
 * - Client-side contact form validation
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'portfolio-theme';
  const EMAIL_RECIPIENT = 'karepalliprem@gmail.com';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const normalized = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', normalized);

    if (themeToggle) {
      const isLight = normalized === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }

    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        normalized === 'light' ? '#f8fafc' : '#0b1120'
      );
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (err) {
        /* Ignore storage errors in privacy-restricted environments */
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setNavOpen(open) {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setNavOpen(!currentlyOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setNavOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      const clickedInside =
        primaryNav.contains(event.target) || navToggle.contains(event.target);
      if (!clickedInside && navToggle.getAttribute('aria-expanded') === 'true') {
        setNavOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Sticky Header Shadow & Active Section Scrollspy
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function setActiveNavLink(sectionId) {
    navLinks.forEach(function (link) {
      const isMatch = link.getAttribute('href') === '#' + sectionId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateScrollState() {
    const scrollY = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 12);
    }

    if (sections.length === 0) return;

    if (scrollY < 80) {
      setActiveNavLink(sections[0].id);
      return;
    }

    const atBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) {
      setActiveNavLink(sections[sections.length - 1].id);
      return;
    }

    const headerOffset = (siteHeader ? siteHeader.offsetHeight : 68) + 120;
    let activeId = sections[0].id;

    for (let i = 0; i < sections.length; i += 1) {
      if (sections[i].offsetTop - headerOffset <= scrollY) {
        activeId = sections[i].id;
      }
    }

    setActiveNavLink(activeId);
  }

  let scrollTicking = false;
  function onScroll() {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        updateScrollState();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }

  updateScrollState();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealVisibleNow() {
    const thresholdY = window.innerHeight * 0.96;
    revealElements.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < thresholdY && rect.bottom > 0) {
        el.classList.add('is-visible');
      }
    });
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.05
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });

    revealVisibleNow();
    window.addEventListener('hashchange', function () {
      setTimeout(revealVisibleNow, 150);
    });
  }

  /* ------------------------------------------------------------------------
     5. Copy Email Button
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (copyBtn && copyFeedback) {
    let resetTimer = null;

    copyBtn.addEventListener('click', function () {
      const value = copyBtn.getAttribute('data-copy') || EMAIL_RECIPIENT;

      function showCopied() {
        copyFeedback.textContent = 'Copied!';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          copyFeedback.textContent = 'Copy';
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(showCopied).catch(function () {
          fallbackCopy(value, showCopied);
        });
      } else {
        fallbackCopy(value, showCopied);
      }
    });
  }

  function fallbackCopy(text, onSuccess) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      if (document.execCommand('copy')) {
        onSuccess();
      }
    } catch (err) {
      /* Clipboard copy not supported */
    }
    document.body.removeChild(temp);
  }

  /* ------------------------------------------------------------------------
     6. Contact Form Validation
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const formStatus = document.getElementById('form-status');

  function setFieldState(input, errorEl, message) {
    if (!input || !errorEl) return;
    errorEl.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      setFieldState(nameInput, nameError, 'Please enter your name.');
      return false;
    }
    if (value.length < 2) {
      setFieldState(nameInput, nameError, 'Name should be at least 2 characters.');
      return false;
    }
    setFieldState(nameInput, nameError, '');
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      setFieldState(emailInput, emailError, 'Please enter your email address.');
      return false;
    }
    if (!EMAIL_REGEX.test(value)) {
      setFieldState(emailInput, emailError, 'Please enter a valid email address.');
      return false;
    }
    setFieldState(emailInput, emailError, '');
    return true;
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      setFieldState(messageInput, messageError, 'Please enter a message.');
      return false;
    }
    if (value.length < 10) {
      setFieldState(messageInput, messageError, 'Message should be at least 10 characters.');
      return false;
    }
    setFieldState(messageInput, messageError, '');
    return true;
  }

  if (contactForm && nameInput && emailInput && messageInput && formStatus) {
    // Re-validate fields on input once they have been flagged invalid
    [
      [nameInput, validateName],
      [emailInput, validateEmail],
      [messageInput, validateMessage]
    ].forEach(function (pair) {
      const input = pair[0];
      const validator = pair[1];
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') {
          validator();
        }
      });
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (!isNameValid || !isEmailValid || !isMessageValid) {
        formStatus.hidden = false;
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please fix the highlighted fields before sending.';

        if (!isNameValid) {
          nameInput.focus();
        } else if (!isEmailValid) {
          emailInput.focus();
        } else {
          messageInput.focus();
        }
        return;
      }

      const senderName = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const senderMessage = messageInput.value.trim();

      const subject = encodeURIComponent('Portfolio Inquiry from ' + senderName);
      const body = encodeURIComponent(
        'Name: ' + senderName + '\nEmail: ' + senderEmail + '\n\n' + senderMessage
      );
      const mailtoHref = 'mailto:' + EMAIL_RECIPIENT + '?subject=' + subject + '&body=' + body;

      formStatus.hidden = false;
      formStatus.className = 'form-status is-success';
      formStatus.textContent = '';

      const confirmation = document.createTextNode(
        'Thanks, ' +
          senderName +
          '! Your message has been validated. Since this site is static, '
      );
      const mailLink = document.createElement('a');
      mailLink.href = mailtoHref;
      mailLink.textContent = 'click here to open it in your email app';
      const trailing = document.createTextNode(
        ' or email ' + EMAIL_RECIPIENT + ' directly.'
      );

      formStatus.appendChild(confirmation);
      formStatus.appendChild(mailLink);
      formStatus.appendChild(trailing);

      contactForm.reset();
    });
  }
})();
