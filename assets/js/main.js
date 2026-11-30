/**
 * NetConnect Technology Group — Main Interactive Script
 * Zero dependencies, accessible navigation, smooth scroll reveal, and contact form handling.
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  /* 1. Sticky Header Scroll Elevation */
  var header = document.getElementById('site-header');
  if (header) {
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* 2. Mobile Navigation Drawer */
  var navToggle = document.getElementById('mobile-nav-toggle');
  var mobileDrawer = document.getElementById('mobile-nav-drawer');

  if (navToggle && mobileDrawer) {
    var setDrawerOpen = function (isOpen) {
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      mobileDrawer.classList.toggle('is-open', isOpen);
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.classList.toggle('nav-open', isOpen);
    };

    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });

    // Close drawer on Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });

    // Close drawer when clicking a navigation link
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    // Close drawer when resizing past desktop breakpoint
    var desktopMq = window.matchMedia('(min-width: 960px)');
    var handleMqChange = function (e) {
      if (e.matches && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    };
    if (desktopMq.addEventListener) {
      desktopMq.addEventListener('change', handleMqChange);
    } else if (desktopMq.addListener) {
      desktopMq.addListener(handleMqChange);
    }
  }

  /* 3. Accessible Desktop Services Dropdown Toggle */
  var dropdownItems = document.querySelectorAll('.site-nav__item--dropdown');
  dropdownItems.forEach(function (item) {
    var trigger = item.querySelector('[data-dropdown-trigger]');
    if (!trigger) return;

    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      var open = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', function (event) {
      if (!item.contains(event.target) && item.classList.contains('is-open')) {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    item.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && item.classList.contains('is-open')) {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });
  });

  /* 4. Dynamic Copyright Year */
  var yearSpans = document.querySelectorAll('[data-current-year]');
  var currentYear = String(new Date().getFullYear());
  yearSpans.forEach(function (el) {
    el.textContent = currentYear;
  });

  /* 5. Contact Form Validation & Resilient Submission */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var statusBox = document.getElementById('form-status');
    var submitBtn = document.getElementById('contact-submit-btn');

    var validators = {
      Name: function (val) {
        if (!val.trim()) return 'Please enter your full name.';
        if (val.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      },
      Email: function (val) {
        if (!val.trim()) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())) {
          return 'Please enter a valid email address.';
        }
        return '';
      },
      Message: function (val) {
        if (!val.trim()) return 'Please share a brief overview of your project or inquiry.';
        if (val.trim().length < 10) return 'Please provide at least 10 characters so our team can assist you.';
        return '';
      }
    };

    var validateField = function (input) {
      var rule = validators[input.name];
      if (!rule) return true;
      var msg = rule(input.value);
      var errEl = document.getElementById('error-' + input.id);
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        if (errEl) errEl.textContent = msg;
        return false;
      }
      input.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
      return true;
    };

    contactForm.querySelectorAll('input, textarea').forEach(function (field) {
      field.addEventListener('blur', function () {
        if (validators[field.name]) validateField(field);
      });
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    var showStatus = function (type, html) {
      if (!statusBox) return;
      statusBox.className = 'form-status is-visible form-status--' + type;
      statusBox.innerHTML = html;
      statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    var buildMailtoHref = function (data) {
      var subject = encodeURIComponent(
        'NetConnect Website Inquiry' + (data.Service ? ' — ' + data.Service : '')
      );
      var bodyLines = [
        'Name: ' + data.Name,
        'Email: ' + data.Email,
        data.Phone ? 'Phone: ' + data.Phone : null,
        data.Service ? 'Service Interest: ' + data.Service : null,
        '',
        'Message:',
        data.Message
      ].filter(function (line) {
        return line !== null;
      });
      return 'mailto:info@netconnecttech.com?subject=' + subject + '&body=' + encodeURIComponent(bodyLines.join('\n'));
    };

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      // Honeypot check
      var hp = contactForm.querySelector('input[name="website"]');
      if (hp && hp.value.trim() !== '') return;

      var firstInvalid = null;
      var isValid = true;
      ['Name', 'Email', 'Message'].forEach(function (name) {
        var input = contactForm.elements[name];
        if (input && !validateField(input)) {
          isValid = false;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        showStatus('error', 'Please review the highlighted fields above and try again.');
        return;
      }

      var payload = {
        Name: contactForm.elements.Name.value.trim(),
        Email: contactForm.elements.Email.value.trim(),
        Phone: contactForm.elements.Phone ? contactForm.elements.Phone.value.trim() : '',
        Service: contactForm.elements.Service ? contactForm.elements.Service.value : '',
        Message: contactForm.elements.Message.value.trim()
      };

      var actionUrl = contactForm.getAttribute('action');
      var isStaticHost =
        window.location.protocol === 'file:' ||
        window.location.hostname.endsWith('github.io') ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      if (isStaticHost || !actionUrl) {
        var mailto = buildMailtoHref(payload);
        showStatus(
          'success',
          '<strong>Inquiry prepared for NetConnect Technology Group.</strong><br>' +
            'Because this preview is hosted statically without the production PHP mail handler, you can send your pre-filled inquiry directly via email or call <strong>1-866-56WIRED</strong>.' +
            '<div class="form-status__actions">' +
            '<a class="btn btn--primary btn--sm" href="' + mailto + '">Open Pre-Filled Email</a>' +
            '<a class="btn btn--outline-dark btn--sm" href="tel:+18665694733">Call 1-866-56WIRED</a>' +
            '</div>'
        );
        return;
      }

      // Production submission to PHP / serverless endpoint
      var originalBtnText = submitBtn ? submitBtn.textContent : 'Send Inquiry';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      var formData = new URLSearchParams();
      Object.keys(payload).forEach(function (k) {
        formData.append(k, payload[k]);
      });

      fetch(actionUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
        body: formData.toString()
      })
        .then(function (resp) {
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          return resp.text();
        })
        .then(function (text) {
          if (text.trim().slice(0, 2).toUpperCase() === 'OK') {
            contactForm.reset();
            showStatus(
              'success',
              '<strong>Thank you — we have received your message.</strong> A NetConnect specialist will follow up with you shortly.'
            );
          } else {
            throw new Error(text || 'Unexpected response');
          }
        })
        .catch(function () {
          var mailto = buildMailtoHref(payload);
          showStatus(
            'error',
            'We could not submit the form automatically right now. Please send your inquiry directly to <strong>info@netconnecttech.com</strong> or call <strong>1-866-56WIRED</strong>.' +
              '<div class="form-status__actions">' +
              '<a class="btn btn--primary btn--sm" href="' + mailto + '">Send via Email Client</a>' +
              '</div>'
          );
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
        });
    });
  }
})();
