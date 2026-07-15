/* Vibx site — interações compartilhadas */
(function () {
  // Header muda de fundo ao rolar
  var header = document.querySelector('.header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Menu mobile
  var burger = document.querySelector('.hamburger');
  var mnav = document.querySelector('.mobile-nav');
  var overlay = document.querySelector('.overlay');
  function closeMenu() {
    if (mnav) mnav.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
  if (burger) burger.addEventListener('click', function () {
    mnav.classList.add('open');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
  document.querySelectorAll('.mobile-close, .overlay, .mobile-nav a').forEach(function (el) {
    el.addEventListener('click', closeMenu);
  });

  // FAQ acordeão
  document.querySelectorAll('.faq__q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq');
      var ans = item.querySelector('.faq__a');
      var isOpen = item.classList.contains('open');
      item.classList.toggle('open');
      ans.style.maxHeight = isOpen ? null : ans.scrollHeight + 'px';
    });
  });

  // Abas genéricas: [data-tabs] com botões [data-tab] e painéis [data-panel]
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var btns = group.querySelectorAll('[data-tab]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-tab');
        btns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        group.querySelectorAll('[data-panel]').forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-panel') === target);
        });
        // fecha faqs abertos ao trocar de aba
        group.querySelectorAll('.faq.open').forEach(function (f) {
          f.classList.remove('open');
          var a = f.querySelector('.faq__a'); if (a) a.style.maxHeight = null;
        });
      });
    });
  });

  // Palavras rotativas no hero
  var swap = document.querySelector('[data-swap]');
  if (swap) {
    var words = JSON.parse(swap.getAttribute('data-swap'));
    var i = 0;
    setInterval(function () {
      i = (i + 1) % words.length;
      swap.style.opacity = 0;
      setTimeout(function () { swap.textContent = words[i]; swap.style.opacity = 1; }, 200);
    }, 2200);
    swap.style.transition = 'opacity .25s ease';
  }

  // Voltar ao topo
  document.querySelectorAll('[data-top]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Ano no rodapé
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
