/* ==========================================================================
   Simply Taylor Olivia Photography — interactions
   ========================================================================== */
(function () {
  'use strict';

  var $  = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- current year ---------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----------------------------------------------------------------------
     Image placeholders — until real photos are dropped into /images
     ---------------------------------------------------------------------- */
  function markMissing(img) {
    img.classList.add('is-missing');
    var holder = img.parentElement;
    if (holder && !holder.hasAttribute('data-ph-fallback')) {
      holder.setAttribute('data-ph-fallback', img.getAttribute('data-ph') || 'Add your photo');
    }
  }

  $$('img[data-ph]').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) markMissing(img);
    img.addEventListener('error', function () { markMissing(img); });
  });

  /* ----------------------------------------------------------------------
     Navigation
     ---------------------------------------------------------------------- */
  var nav = $('#nav');
  var navLinks = $('#navLinks');
  var navToggle = $('#navToggle');

  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-stuck', window.scrollY > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    $$('a', navLinks).forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ----------------------------------------------------------------------
     Reveal on scroll
     ---------------------------------------------------------------------- */
  var revealables = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ----------------------------------------------------------------------
     Portfolio filter
     ---------------------------------------------------------------------- */
  var tiles = $$('#galleryGrid .tile');

  $$('#filters .filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');

      $$('#filters .filter').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      tiles.forEach(function (tile) {
        var show = cat === 'all' || tile.getAttribute('data-cat') === cat;
        tile.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ----------------------------------------------------------------------
     Lightbox
     ---------------------------------------------------------------------- */
  var lightbox = $('#lightbox');
  var lbImage = $('#lbImage');
  var lbCaption = $('#lbCaption');
  var lbIndex = 0;

  function visibleTiles() {
    return tiles.filter(function (t) { return !t.classList.contains('is-hidden'); });
  }

  function showAt(i) {
    var list = visibleTiles();
    if (!list.length) return;
    lbIndex = (i + list.length) % list.length;
    var img = $('img', list[lbIndex]);
    lbImage.src = img.currentSrc || img.src;
    lbImage.alt = img.alt || '';
    lbCaption.textContent = img.alt || '';
    // Broken source? fall back to the tile's descriptive label.
    lbImage.onerror = function () {
      lbCaption.textContent = (img.getAttribute('data-ph') || 'Photo coming soon') + ' — add this image to /images';
    };
  }

  function openLightbox(tile) {
    if (!lightbox) return;
    showAt(visibleTiles().indexOf(tile));
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbImage.src = '';
  }

  tiles.forEach(function (tile) {
    tile.addEventListener('click', function () { openLightbox(tile); });
  });

  if (lightbox) {
    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lbPrev').addEventListener('click', function () { showAt(lbIndex - 1); });
    $('#lbNext').addEventListener('click', function () { showAt(lbIndex + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showAt(lbIndex - 1);
      if (e.key === 'ArrowRight') showAt(lbIndex + 1);
    });
  }

  /* ----------------------------------------------------------------------
     Testimonial rotator
     ---------------------------------------------------------------------- */
  var quotes = $$('#quotes .quote');
  var dotsWrap = $('#quoteDots');
  var qIndex = 0;
  var qTimer = null;

  function goToQuote(i) {
    qIndex = (i + quotes.length) % quotes.length;
    quotes.forEach(function (q, n) { q.classList.toggle('is-active', n === qIndex); });
    if (dotsWrap) {
      $$('button', dotsWrap).forEach(function (d, n) {
        d.classList.toggle('is-active', n === qIndex);
        d.setAttribute('aria-selected', String(n === qIndex));
      });
    }
  }

  function startQuotes() {
    stopQuotes();
    qTimer = setInterval(function () { goToQuote(qIndex + 1); }, 7000);
  }
  function stopQuotes() {
    if (qTimer) clearInterval(qTimer);
    qTimer = null;
  }

  if (quotes.length && dotsWrap) {
    quotes.forEach(function (_, n) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Testimonial ' + (n + 1));
      dot.addEventListener('click', function () { goToQuote(n); startQuotes(); });
      dotsWrap.appendChild(dot);
    });
    goToQuote(0);
    startQuotes();

    var quotesSection = $('#kind-words');
    quotesSection.addEventListener('mouseenter', stopQuotes);
    quotesSection.addEventListener('mouseleave', startQuotes);
  }

  /* ----------------------------------------------------------------------
     Contact form
     ---------------------------------------------------------------------- */
  var form = $('#contactForm');
  var status = $('#formStatus');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'form__status';
      status.textContent = '';

      var required = $$('[required]', form);
      var firstBad = null;

      required.forEach(function (field) {
        var bad = !field.value.trim() || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
        field.classList.toggle('has-error', bad);
        if (bad && !firstBad) firstBad = field;
      });

      if (firstBad) {
        status.textContent = 'Please fill in the highlighted fields.';
        status.classList.add('is-error');
        firstBad.focus();
        return;
      }

      var action = form.getAttribute('action') || '';
      if (action.indexOf('YOUR_FORM_ID') !== -1) {
        status.textContent = 'Form not connected yet — add your Formspree ID to the form action.';
        status.classList.add('is-error');
        return;
      }

      var btn = $('button[type="submit"]', form);
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          status.textContent = 'Thank you — your inquiry is on its way. I’ll be in touch within two business days.';
          status.classList.add('is-ok');
        })
        .catch(function () {
          status.textContent = 'Something went wrong. Please email hello@simplytaylorolivia.com instead.';
          status.classList.add('is-error');
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = label;
        });
    });

    $$('input, select, textarea', form).forEach(function (field) {
      field.addEventListener('input', function () { field.classList.remove('has-error'); });
    });
  }
})();
