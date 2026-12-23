(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // menu mobile
  var t = document.querySelector('.nav-toggle'), l = document.querySelector('.nav-links');
  if (t && l) {
    t.addEventListener('click', function () {
      var open = l.classList.toggle('open');
      t.classList.toggle('open', open);
      t.setAttribute('aria-expanded', open);
    });
    l.addEventListener('click', function (e) { if (e.target.tagName === 'A') { l.classList.remove('open'); t.classList.remove('open'); } });
  }

  // header sólido ao rolar
  var h = document.querySelector('.site-header');
  function onScroll() { if (h) h.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // palavra que alterna no hero
  var r = document.querySelector('.rotator span');
  if (r && !reduce) {
    var words = r.dataset.words.split(','), i = 0;
    setInterval(function () {
      r.classList.add('out');
      setTimeout(function () { i = (i + 1) % words.length; r.textContent = words[i]; r.classList.remove('out'); }, 350);
    }, 2400);
  }

  // carrosséis horizontais
  document.querySelectorAll('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function () {
      var tr = document.querySelector(b.dataset.scroll);
      if (!tr) return;
      var card = tr.firstElementChild, w = card ? card.getBoundingClientRect().width + 24 : 320;
      tr.scrollBy({ left: w * Number(b.dataset.dir), behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  // filtro do blog
  var segs = document.querySelectorAll('.seg');
  segs.forEach(function (c) {
    c.addEventListener('click', function () {
      segs.forEach(function (x) { x.classList.remove('active'); });
      c.classList.add('active');
      var f = c.dataset.filter;
      document.querySelectorAll('#post-grid .post-card').forEach(function (p) {
        var tags = (p.dataset.tags || '').split(' ');
        p.classList.toggle('hidden', f !== '*' && tags.indexOf(f) === -1);
      });
    });
  });

  // revelar ao rolar
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
})();
