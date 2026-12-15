/* ============================================
   Ruan Vidal | Videomaker em Passo Fundo — script.js
   Topo, animações, vídeos preguiçosos, modal,
   cursor PLAY e formulário que registra e abre o WhatsApp.
============================================ */
(function () {
  'use strict';

  var WHATSAPP = '5554996025615';

  /* Endpoint que registra o lead (planilha/CRM) antes de abrir o WhatsApp.
     Mesmo modelo do site da YuPe: URL /exec de um Google Apps Script.
     Vazio = o formulário funciona igual, só não registra. */
  var LEAD_URL = '';

  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ehToque = window.matchMedia('(hover: none)').matches;

  /* ---------- 01. ANO NO RODAPÉ ---------- */
  document.querySelectorAll('[data-ano]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 02. TOPO SÓLIDO AO ROLAR ---------- */
  var topo = document.getElementById('topo');
  function topoSolido() { topo.classList.toggle('is-solido', window.scrollY > 40); }
  window.addEventListener('scroll', topoSolido, { passive: true });
  topoSolido();

  /* ---------- 03. TIMECODE DO VISOR ---------- */
  var tc = document.querySelector('[data-timecode]');
  if (tc && !reduzMovimento) {
    var inicio = performance.now();
    setInterval(function () {
      var t = (performance.now() - inicio) / 1000;
      var h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = Math.floor(t) % 60, f = Math.floor((t % 1) * 24);
      tc.textContent = [h, m, s, f].map(function (n) { return (n < 10 ? '0' : '') + n; }).join(':');
    }, 125); // 8 atualizações por segundo bastam e não pesam
  }

  /* ---------- 04. VÍDEO DO HERO ----------
     O pôster aparece na hora; o vídeo só toca se carregar.
     Em conexão econômica, fica só o pôster. */
  var heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    var economia = navigator.connection && navigator.connection.saveData;
    if (economia || reduzMovimento) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
    } else {
      var p = heroVideo.play();
      if (p && p.catch) p.catch(function () {});
    }
  }

  /* ---------- 05. VÍDEOS PREGUIÇOSOS (serviços e reels) ----------
     Só baixam quando chegam perto da tela; pausam quando saem. */
  var lazyVideos = document.querySelectorAll('video[data-lazy-src]');
  if ('IntersectionObserver' in window && !reduzMovimento) {
    var ioVideo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          if (!v.src) { v.src = v.dataset.lazySrc; }
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        } else if (v.src) {
          v.pause();
        }
      });
    }, { rootMargin: '200px 0px' });
    lazyVideos.forEach(function (v) { ioVideo.observe(v); });
  }

  /* ---------- 06. PRÉVIA NOS CARDS DE TRABALHO (desktop) ---------- */
  var trabalhos = document.querySelectorAll('.trabalho[data-video]');
  if (!ehToque && !reduzMovimento) {
    trabalhos.forEach(function (card) {
      var v = card.querySelector('video[data-preview]');
      if (!v) return;
      card.addEventListener('mouseenter', function () {
        if (!v.src) v.src = v.dataset.preview;
        var pr = v.play();
        if (pr && pr.then) pr.then(function () { card.classList.add('is-preview'); }).catch(function () {});
      });
      card.addEventListener('mouseleave', function () {
        card.classList.remove('is-preview');
        v.pause();
      });
    });
  }

  /* ---------- 07. MODAL DE VÍDEO ---------- */
  var modal = document.getElementById('modal');
  var modalVideo = modal.querySelector('.modal-video');
  var focoAnterior = null;

  function abrirModal(src) {
    focoAnterior = document.activeElement;
    modalVideo.src = src;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
        var pr = modalVideo.play(); if (pr && pr.catch) pr.catch(function () {});
    modal.querySelector('[data-fechar]').focus();
  }
  function fecharModal() {
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    modal.hidden = true;
    document.body.style.overflow = '';
        if (focoAnterior) focoAnterior.focus();
  }

  trabalhos.forEach(function (card) {
    card.addEventListener('click', function () { abrirModal(card.dataset.video); });
  });
  var botaoReel = document.querySelector('[data-reel]');
  if (botaoReel) botaoReel.addEventListener('click', function () { abrirModal('assets/videos/reel-principal.mp4'); });

  modal.addEventListener('click', function (e) {
    if (e.target === modal || e.target.hasAttribute('data-fechar')) fecharModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) fecharModal();
  });

  /* ---------- 08. CURSOR PLAY (desktop) ---------- */
  var cursor = document.querySelector('.cursor-play');
  if (cursor && !ehToque) {
    document.addEventListener('mousemove', function (e) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    }, { passive: true });
    document.querySelectorAll('.trabalho[data-video], .hero-midia').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('on'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('on'); });
    });
  }

  /* ---------- 09. ANIMAÇÕES (GSAP + ScrollTrigger) ----------
     Tudo é progressivo: se as bibliotecas não carregarem, a página
     fica completa e legível, só sem movimento. */
  window.addEventListener('load', function () {
    if (reduzMovimento || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    // rolagem nativa: a rolagem suave (Lenis) deixava a página travando

    // headlines: cada linha sobe de dentro de uma máscara
    document.querySelectorAll('[data-split]').forEach(function (el) {
      var partes = el.innerHTML.split(/<br\s*\/?>/i);
      el.innerHTML = partes.map(function (p) {
        return '<span class="linha"><span>' + p + '</span></span>';
      }).join('');
      gsap.from(el.querySelectorAll('.linha > span'), {
        yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });

    // manifesto: palavra a palavra conforme a rolagem
    var manifesto = document.querySelector('[data-words]');
    if (manifesto) {
      var palavras = manifesto.textContent.trim().split(/\s+/);
      manifesto.innerHTML = palavras.map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
      var ws = manifesto.querySelectorAll('.w');
      var aceso = 0;
      ScrollTrigger.create({
        trigger: manifesto, start: 'top 80%', end: 'bottom 45%', scrub: true,
        onUpdate: function (self) {
          var n = Math.round(self.progress * ws.length);
          if (n === aceso) return; // só mexe no DOM quando muda
          var de = Math.min(n, aceso), ate = Math.max(n, aceso);
          for (var i = de; i < ate; i++) ws[i].classList.toggle('on', i < n);
          aceso = n;
        }
      });
    }

    // parallax leve nas mídias
    // parallax leve só nas capas dos trabalhos, e só no desktop
    if (!ehToque) gsap.utils.toArray('.trabalho-midia img').forEach(function (m) {
      gsap.set(m, { scale: 1.08 });
      gsap.fromTo(m, { yPercent: -3 }, {
        yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    // blocos sobem de leve (nunca começam invisíveis)
    gsap.utils.toArray('.servico, .passo, .depoimento, .reel, .faq-lista details').forEach(function (b) {
      gsap.from(b, { y: 24, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 92%' } });
    });

    // assinatura do rodapé desliza conforme a rolagem
    gsap.fromTo('.rodape-assinatura', { xPercent: 4 }, {
      xPercent: 0, ease: 'none',
      scrollTrigger: { trigger: '.rodape', start: 'top bottom', end: 'bottom bottom', scrub: true }
    });
  });

  /* ---------- 10. FORMULÁRIO → REGISTRO → WHATSAPP ---------- */
  var form = document.getElementById('form-orcamento');
  var erro = document.getElementById('form-erro');

  function registrarLead(payload, pronto) {
    var feito = false;
    function seguir() { if (!feito) { feito = true; pronto(); } }
    if (!LEAD_URL || !window.fetch) { seguir(); return; }
    var limite = setTimeout(seguir, 4000); // nunca segura o lead mais que 4s
    try {
      fetch(LEAD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        keepalive: true
      }).then(function () { clearTimeout(limite); seguir(); })
        .catch(function () { clearTimeout(limite); seguir(); });
    } catch (e) { clearTimeout(limite); seguir(); }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = {};
    new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });

    // validação simples: todos obrigatórios, WhatsApp com DDD
    var ok = true;
    ['nome', 'whatsapp', 'tipo', 'data', 'cidade', 'verba'].forEach(function (k) {
      var campo = form.elements[k].closest('.campo');
      var valido = k === 'whatsapp' ? d[k].replace(/\D/g, '').length >= 10 : !!d[k];
      campo.classList.toggle('is-erro', !valido);
      if (!valido) ok = false;
    });
    erro.hidden = ok;
    if (!ok) return;

    var msg = [
      'Oii, Ruan! Vim pelo seu site e quero um orçamento.',
      '',
      'Projeto: ' + d.tipo,
      'Data ou prazo: ' + d.data,
      'Cidade: ' + d.cidade,
      'Investimento previsto: ' + d.verba,
      '',
      'Nome: ' + d.nome,
      'WhatsApp: ' + d.whatsapp
    ].join('\n');
    var link = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);

    // abre a aba no clique (senão o navegador bloqueia) e só depois do registro manda pro WhatsApp
    var aba = null;
    try { aba = window.open('', '_blank'); } catch (err) {}

    registrarLead({
      origem: 'site-ruan-vidal', nome: d.nome, whatsapp: d.whatsapp, tipo: d.tipo,
      data: d.data, cidade: d.cidade, verba: d.verba, site: d.site, enviadoEm: new Date().toISOString()
    }, function () {
      if (aba && !aba.closed) aba.location.href = link;
      else window.location.href = link;
    });

    form.reset();
  });
})();
