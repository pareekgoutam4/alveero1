/* Alveero — minimal behaviour. NATIVE scroll only: no scroll hijacking, no wheel handlers,
   no parallax, no pinned sections. Just: mobile menu, a light fade-in, and the enquiry form. */
(function () {
  var doc = document;
  // Links in the HTML point at explicit .../index.html so the site also works when opened from disk (file://).
  // On a server, switch them to the clean folder URLs (/products/aero/) — same pages, nicer URLs, no redirects.
  if (location.protocol !== 'file:') {
    doc.querySelectorAll('a[href*="index.html"]').forEach(function (a) {
      var h = a.getAttribute('href').replace(/index\.html(?=$|[?#])/, '');
      a.setAttribute('href', h === '' || h.charAt(0) === '?' || h.charAt(0) === '#' ? './' + h : h);
    });
  }
  // mobile menu
  var nav = doc.querySelector('.nav'), burger = nav && nav.querySelector('.burger');
  if (burger) {
    var setOpen = function (o) { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); };
    burger.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.querySelectorAll('.links a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }
  // fade-in on view (content is visible by default; this only runs when JS + IntersectionObserver exist)
  var els = doc.querySelectorAll('.rv');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
    // safety net: never leave content hidden
    setTimeout(function () { els.forEach(function (el) { el.classList.add('in'); }); }, 4000);
  } else els.forEach(function (el) { el.classList.add('in'); });

  // enquiry form -> opens an email draft (static site, no server)
  var form = doc.getElementById('enquire');
  if (form) {
    var sel = form.querySelector('#f-product'), q = new URLSearchParams(location.search).get('product');
    if (q && sel) sel.value = q;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim(), contact = form.contact.value.trim(), ok = true;
      [['name', name], ['contact', contact]].forEach(function (p) {
        var wrap = form[p[0]].closest('.f'); var bad = !p[1]; wrap.classList.toggle('bad', bad); if (bad) ok = false;
      });
      var note = doc.getElementById('f-note');
      if (!ok) { note.textContent = 'Please add your name and a phone number or email.'; return; }
      var prod = sel && sel.value ? sel.options[sel.selectedIndex].text : 'General enquiry';
      var body = 'Name: ' + name + '\nPhone / email: ' + contact + '\nProduct: ' + prod + '\n\n' + form.msg.value.trim();
      location.href = 'mailto:' + form.getAttribute('data-mailto') + '?subject=' + encodeURIComponent('Alveero enquiry — ' + prod) + '&body=' + encodeURIComponent(body);
      note.textContent = 'Opening your email app… if nothing opens, write to ' + form.getAttribute('data-mailto') + '.';
    });
  }
})();
