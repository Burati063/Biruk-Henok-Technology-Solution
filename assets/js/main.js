/* Portfolio interactions: navigation, filtering, reveals, contact links, secure briefing form, print. */
(function () {
  'use strict';

  /* ---------- Header state on scroll ---------- */
  var header = document.querySelector('[data-header]');
  var updateHeader = function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('primary-nav');

  if (navToggle && nav && header) {
    var setNav = function (open) {
      navToggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    };

    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (nav.classList.contains('is-open') && !header.contains(event.target)) {
        setNav(false);
      }
    });

    var desktop = window.matchMedia('(min-width: 901px)');
    var onBreakpoint = function (event) {
      if (event.matches) setNav(false);
    };
    if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
    else if (desktop.addListener) desktop.addListener(onBreakpoint);
  }

  /* ---------- Project filter by stage ---------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var projects = Array.prototype.slice.call(document.querySelectorAll('.project'));
  var filterStatus = document.querySelector('[data-filter-status]');

  if (filterButtons.length && projects.length) {
    var applyFilter = function (filter) {
      var visible = 0;
      var activeLabel = 'All';

      projects.forEach(function (project) {
        var match = filter === 'all' || project.getAttribute('data-status') === filter;
        project.hidden = !match;
        if (match) visible += 1;
      });

      filterButtons.forEach(function (button) {
        var active = button.getAttribute('data-filter') === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
        if (active) activeLabel = button.getAttribute('data-label') || 'All';
      });

      if (filterStatus) {
        filterStatus.textContent = filter === 'all'
          ? 'Showing all ' + visible + ' systems.'
          : 'Showing ' + visible + ' of ' + projects.length + ' systems: ' + activeLabel + '.';
      }
    };

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        applyFilter(button.getAttribute('data-filter'));
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealItems.length && 'IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal', 'is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  /* ---------- Highlight the current section in the header nav ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav__links a[href^="#"]'));
  var spySections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (navLinks.length && spySections.length && 'IntersectionObserver' in window) {
    var clearCurrent = function () {
      navLinks.forEach(function (link) { link.removeAttribute('aria-current'); });
    };

    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    spySections.forEach(function (section) { spyObserver.observe(section); });

    window.addEventListener('scroll', function () {
      var first = spySections[0];
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.55) {
        clearCurrent();
      }
    }, { passive: true });
  }

  /* ---------- Print / save as PDF ---------- */
  Array.prototype.slice.call(document.querySelectorAll('[data-print]')).forEach(function (button) {
    button.addEventListener('click', function () {
      window.print();
    });
  });

  /* ---------- Optional contact buttons from site-config.js ---------- */
  var config = window.PORTFOLIO_CONFIG || {};
  var contactActions = document.querySelector('[data-contact-actions]');
  var contactNote = document.querySelector('[data-contact-note]');
  var email = typeof config.contactEmail === 'string' ? config.contactEmail.trim() : '';
  var phone = typeof config.contactPhone === 'string' ? config.contactPhone.trim() : '';
  var subject = typeof config.briefingSubject === 'string' && config.briefingSubject.trim()
    ? config.briefingSubject.trim()
    : 'Request for briefing: Government and law enforcement systems portfolio';

  var createContactLink = function (href, label, variant, iconId) {
    var link = document.createElement('a');
    link.className = 'btn ' + variant;
    link.href = href;
    link.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#' + iconId + '"></use></svg>' + label;
    return link;
  };

  if (contactActions && (email || phone)) {
    if (email) {
      contactActions.appendChild(createContactLink(
        'mailto:' + email + '?subject=' + encodeURIComponent(subject),
        'Email the team',
        'btn--gold',
        'i-mail'
      ));
    }

    if (phone) {
      contactActions.appendChild(createContactLink(
        'tel:' + phone.replace(/[^\d+]/g, ''),
        'Call the team',
        'btn--outline-light',
        'i-phone'
      ));
    }

    if (contactNote) contactNote.hidden = true;
  }

  /* ---------- Project media viewer (pictures and videos) ---------- */
  var mediaDialog = document.querySelector('[data-media-dialog]');

  if (mediaDialog && typeof mediaDialog.showModal === 'function') {
    var mediaKindEl = mediaDialog.querySelector('[data-media-kind]');
    var mediaTitleEl = mediaDialog.querySelector('[data-media-title]');
    var mediaBody = mediaDialog.querySelector('[data-media-body]');
    var mediaFoot = mediaDialog.querySelector('[data-media-foot]');
    var mediaCount = mediaDialog.querySelector('[data-media-count]');
    var mediaPrev = mediaDialog.querySelector('[data-media-prev]');
    var mediaNext = mediaDialog.querySelector('[data-media-next]');
    var mediaClose = mediaDialog.querySelector('[data-media-close]');
    var mediaConfig = config.projectMedia && typeof config.projectMedia === 'object' ? config.projectMedia : {};
    var mediaState = { kind: 'pictures', title: '', items: [], index: 0, opener: null };
    var svgNS = 'http://www.w3.org/2000/svg';

    /* Only media files stored under assets/ are accepted. */
    var isMediaFile = function (value) {
      return typeof value === 'string' && /^assets\/[A-Za-z0-9._\/-]+$/.test(value) && value.indexOf('..') === -1;
    };

    var createIcon = function (iconId, className) {
      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', className || 'icon');
      svg.setAttribute('aria-hidden', 'true');
      var use = document.createElementNS(svgNS, 'use');
      use.setAttribute('href', '#' + iconId);
      svg.appendChild(use);
      return svg;
    };

    var getProjectMedia = function (project) {
      var key = project.getAttribute('data-project') || '';
      var entry = Object.prototype.hasOwnProperty.call(mediaConfig, key) ? mediaConfig[key] : null;
      if (!entry || typeof entry !== 'object') entry = {};
      var heading = project.querySelector('h3');
      var images = [];
      var cardImage = project.querySelector('.project__media img');

      if (cardImage && isMediaFile(cardImage.getAttribute('src'))) {
        images.push({
          src: cardImage.getAttribute('src'),
          alt: cardImage.getAttribute('alt') || ''
        });
      }

      if (Array.isArray(entry.images)) {
        entry.images.forEach(function (image) {
          if (image && isMediaFile(image.src)) {
            images.push({
              src: image.src,
              alt: typeof image.alt === 'string' ? image.alt : ''
            });
          }
        });
      }

      var videos = [];
      if (Array.isArray(entry.videos)) {
        entry.videos.forEach(function (video) {
          if (video && isMediaFile(video.src)) {
            videos.push({
              src: video.src,
              type: typeof video.type === 'string' && /^video\/[a-z0-9.+-]+$/i.test(video.type) ? video.type : 'video/mp4',
              poster: isMediaFile(video.poster) ? video.poster : ''
            });
          }
        });
      }

      return {
        title: heading ? heading.textContent.replace(/\s+/g, ' ').trim() : '',
        images: images,
        videos: videos
      };
    };

    var clearMediaBody = function () {
      var video = mediaBody.querySelector('video');
      if (video) {
        try { video.pause(); } catch (error) { /* ignore */ }
      }
      while (mediaBody.firstChild) mediaBody.removeChild(mediaBody.firstChild);
    };

    var buildVideoEmpty = function () {
      var wrap = document.createElement('div');
      wrap.className = 'media-empty';

      var badge = document.createElement('span');
      badge.className = 'media-empty__icon';
      badge.appendChild(createIcon('i-video', 'icon'));

      var title = document.createElement('p');
      title.className = 'media-empty__title';
      title.textContent = 'No video is available for this system yet.';

      var text = document.createElement('p');
      text.textContent = 'Request a briefing to see a live demonstration of ' + (mediaState.title || 'this system') + '.';

      var link = document.createElement('a');
      link.className = 'btn btn--gold';
      link.href = '#contact';
      link.textContent = 'Request a briefing';
      link.addEventListener('click', function () {
        closeMedia();
      });

      wrap.appendChild(badge);
      wrap.appendChild(title);
      wrap.appendChild(text);
      wrap.appendChild(link);
      return wrap;
    };

    var renderMedia = function () {
      clearMediaBody();
      var item = mediaState.items[mediaState.index];
      var total = mediaState.items.length;

      if (!item) {
        mediaBody.appendChild(buildVideoEmpty());
        if (mediaFoot) mediaFoot.hidden = true;
        return;
      }

      if (mediaState.kind === 'pictures') {
        var image = document.createElement('img');
        image.src = item.src;
        image.alt = item.alt;
        image.decoding = 'async';
        mediaBody.appendChild(image);
      } else {
        var video = document.createElement('video');
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.setAttribute('aria-label', 'Video: ' + mediaState.title);
        if (item.poster) video.poster = item.poster;
        var source = document.createElement('source');
        source.src = item.src;
        source.type = item.type;
        video.appendChild(source);
        mediaBody.appendChild(video);
      }

      if (mediaFoot) mediaFoot.hidden = total < 2;
      if (mediaCount) mediaCount.textContent = (mediaState.index + 1) + ' / ' + total;
    };

    var stepMedia = function (delta) {
      if (mediaState.items.length < 2) return;
      mediaState.index = (mediaState.index + delta + mediaState.items.length) % mediaState.items.length;
      renderMedia();
    };

    var closeMedia = function () {
      if (mediaDialog.open) mediaDialog.close();
    };

    var openMedia = function (kind, project, opener) {
      var data = getProjectMedia(project);
      mediaState.kind = kind;
      mediaState.title = data.title;
      mediaState.items = kind === 'pictures' ? data.images : data.videos;
      mediaState.index = 0;
      mediaState.opener = opener || null;
      if (mediaKindEl) mediaKindEl.textContent = kind === 'pictures' ? 'Pictures' : 'Videos';
      if (mediaTitleEl) mediaTitleEl.textContent = data.title;
      renderMedia();
      document.documentElement.classList.add('media-open');
      if (!mediaDialog.open) mediaDialog.showModal();
    };

    mediaDialog.addEventListener('close', function () {
      clearMediaBody();
      document.documentElement.classList.remove('media-open');
      if (mediaState.opener && typeof mediaState.opener.focus === 'function') mediaState.opener.focus();
    });

    Array.prototype.slice.call(document.querySelectorAll('[data-media-open]')).forEach(function (button) {
      button.addEventListener('click', function () {
        var project = button.closest('.project');
        if (!project) return;
        openMedia(button.getAttribute('data-media-open') === 'videos' ? 'videos' : 'pictures', project, button);
      });
    });

    if (mediaClose) mediaClose.addEventListener('click', closeMedia);
    if (mediaPrev) mediaPrev.addEventListener('click', function () { stepMedia(-1); });
    if (mediaNext) mediaNext.addEventListener('click', function () { stepMedia(1); });

    mediaDialog.addEventListener('click', function (event) {
      if (event.target === mediaDialog) closeMedia();
    });

    mediaDialog.addEventListener('keydown', function (event) {
      if (event.target && event.target.tagName === 'VIDEO') return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepMedia(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepMedia(1);
      }
    });
  }

  /* ---------- Briefing request form (sanitized input) ---------- */
  var form = document.querySelector('[data-briefing-form]');

  if (form) {
    /* Only same-origin paths or HTTPS endpoints are accepted. */
    var endpoint = typeof config.contactEndpoint === 'string' ? config.contactEndpoint.trim() : '';
    if (endpoint && endpoint.charAt(0) !== '/' && !/^https:\/\//i.test(endpoint)) endpoint = '';

    var statusEl = form.querySelector('[data-form-status]');
    var submitBtn = form.querySelector('[data-submit]');
    var submitLabel = form.querySelector('[data-submit-label]');
    var copyBtn = form.querySelector('[data-copy-request]');
    var lastRequestText = '';
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var datePattern = /^\d{4}-\d{2}-\d{2}$/;
    var allowedFormats = ['In-person briefing', 'Online meeting', 'Technical review', 'System demonstration'];

    /* Remove control characters and angle brackets, collapse spaces, and cap the length. */
    var cleanLine = function (value, maxLength) {
      return String(value == null ? '' : value)
        .replace(/[\u0000-\u001F\u007F]+/g, ' ')
        .replace(/[<>]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, maxLength);
    };

    /* Keep line breaks in the message, remove other control characters. */
    var cleanMessage = function (value, maxLength) {
      return String(value == null ? '' : value)
        .replace(/\r\n?/g, '\n')
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
        .replace(/[<>]/g, '')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
        .slice(0, maxLength);
    };

    var limits = {
      'br-name': 100,
      'br-org': 150,
      'br-role': 100,
      'br-email': 254,
      'br-phone': 40,
      'br-message': 2000
    };

    var requiredFields = [
      { id: 'br-name', message: 'Please enter your full name.' },
      { id: 'br-org', message: 'Please enter your organization or office.' },
      {
        id: 'br-email',
        message: 'Please enter your official email address.',
        validate: function (value) { return value.length <= 254 && emailPattern.test(value); },
        invalidMessage: 'Please enter a valid email address.'
      },
      { id: 'br-message', message: 'Please add a short message about your request.' }
    ];

    var setStatus = function (kind, text) {
      if (!statusEl) return;
      statusEl.className = 'form-status' + (kind ? ' is-' + kind : '');
      statusEl.textContent = text;
    };

    var setFieldError = function (input, message) {
      var errorBox = input.closest('.field') ? input.closest('.field').querySelector('[data-error]') : null;
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
      if (errorBox) errorBox.textContent = message || '';
    };

    var readField = function (id) {
      var input = document.getElementById(id);
      if (!input) return '';
      var value = id === 'br-message' ? cleanMessage(input.value, limits[id]) : cleanLine(input.value, limits[id]);
      return value;
    };

    var checkField = function (rule) {
      var input = document.getElementById(rule.id);
      if (!input) return true;
      var value = readField(rule.id);
      var message = '';
      if (!value) message = rule.message;
      else if (rule.validate && !rule.validate(value)) message = rule.invalidMessage || rule.message;
      setFieldError(input, message);
      return !message;
    };

    var collectRequest = function () {
      var selectedFormat = readField('br-format');
      var selectedDate = readField('br-date');
      return {
        name: readField('br-name'),
        organization: readField('br-org'),
        role: readField('br-role'),
        email: readField('br-email'),
        phone: readField('br-phone'),
        date: datePattern.test(selectedDate) ? selectedDate : '',
        format: allowedFormats.indexOf(selectedFormat) !== -1 ? selectedFormat : '',
        message: readField('br-message')
      };
    };

    var buildRequestText = function (data) {
      var lines = [
        'Briefing request',
        '',
        'Name: ' + data.name,
        'Organization or office: ' + data.organization
      ];
      if (data.role) lines.push('Role or title: ' + data.role);
      lines.push('Email: ' + data.email);
      if (data.phone) lines.push('Phone: ' + data.phone);
      if (data.format) lines.push('Preferred format: ' + data.format);
      if (data.date) lines.push('Preferred date: ' + data.date);
      lines.push('', 'Message:', data.message);
      return lines.join('\n');
    };

    var copyText = function (text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise(function (resolve, reject) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        try {
          if (document.execCommand('copy')) resolve();
          else reject(new Error('Copy failed'));
        } catch (error) {
          reject(error);
        }
        document.body.removeChild(area);
      });
    };

    requiredFields.forEach(function (rule) {
      var input = document.getElementById(rule.id);
      if (!input) return;
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') checkField(rule);
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!lastRequestText) return;
        copyText(lastRequestText).then(function () {
          setStatus('success', 'Request copied. Paste it into an email or message to the project team.');
        }).catch(function () {
          setStatus('error', 'The request could not be copied. Select the text in the form and copy it manually.');
        });
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var honeypot = form.elements.bh_hp;
      if (honeypot && honeypot.value) {
        honeypot.value = '';
        setStatus('error', 'The request could not be sent. Please try again.');
        return;
      }

      var firstInvalid = null;
      requiredFields.forEach(function (rule) {
        if (!checkField(rule) && !firstInvalid) firstInvalid = document.getElementById(rule.id);
      });

      if (firstInvalid) {
        setStatus('error', 'Please check the highlighted fields and try again.');
        firstInvalid.focus();
        return;
      }

      var data = collectRequest();
      lastRequestText = buildRequestText(data);
      if (copyBtn) copyBtn.hidden = false;

      if (endpoint) {
        var originalLabel = submitLabel ? submitLabel.textContent : '';
        if (submitBtn) submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = 'Sending request…';
        setStatus('', '');

        var payload = {
          name: data.name,
          organization: data.organization,
          role: data.role,
          email: data.email,
          phone: data.phone,
          date: data.date,
          format: data.format,
          message: data.message,
          _subject: subject + ' — ' + data.organization
        };

        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        }).then(function (response) {
          if (!response.ok) throw new Error('Request failed with status ' + response.status);
          form.reset();
          lastRequestText = '';
          if (copyBtn) copyBtn.hidden = true;
          setStatus('success', 'Thank you. Your briefing request has been sent. The team will reply by email.');
        }).catch(function () {
          setStatus('error', 'The request could not be sent. Try again, or use "Copy request" and send the details to the team directly.');
        }).then(function () {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = originalLabel;
        });
        return;
      }

      if (email) {
        window.location.href = 'mailto:' + email
          + '?subject=' + encodeURIComponent(subject + ' — ' + data.organization)
          + '&body=' + encodeURIComponent(lastRequestText);
        setStatus('info', 'Your email app should open with the request ready to send. If it does not open, use "Copy request" and send the details to ' + email + '.');
        return;
      }

      setStatus('info', 'Online sending is not set up yet. Use "Copy request" to copy your details, then send them to the project team.');
    });
  }
})();
