// Flobelar — movimento (GSAP + ScrollTrigger + SplitText), com rolagem nativa do navegador.
// Abertura: o anel dourado e o monograma F se desenham, o nome sobe e as portas do armário se abrem em 3D.
// Só anima transform/opacidade/clip-path para não pesar.
(() => {
  const intro = document.querySelector('.intro');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap || !window.ScrollTrigger) {
    document.documentElement.classList.add('no-motion'); intro && intro.remove();
    window.flobCmp && window.flobCmp(50); return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const $ = s => document.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  root.style.scrollBehavior = 'smooth';

  const countUp = (el, delay = 0) => {
    const to = +el.dataset.count, o = { v: 0 };
    el.textContent = 0;
    gsap.to(o, { v: to, duration: 1.6, delay, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v)) });
  };

  /* ---------- entrada da capa ---------- */
  const calm = '.hero__cta .btn, .top .brand, .top .nav a, .top .burger';
  gsap.set(calm, { transition: 'none' });
  const heroTl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' },
    onComplete: () => gsap.set(calm, { clearProps: 'transition,transform' }) });
  heroTl
    .from('.hero__bg', { scale: 1.15, duration: 2.2, ease: 'power3.out' }, 0)
    .from('.top .brand, .top .nav a, .top .burger', { autoAlpha: 0, y: -14, duration: .8, stagger: .04 }, .2)
    .from('.hero__tag', { autoAlpha: 0, y: 16, duration: 1 }, .25)
    .from('.hero__h .ln > span', { yPercent: 112, duration: 1.2, stagger: .12 }, .3)
    .from('.hero__lead', { autoAlpha: 0, y: 20, duration: .9 }, .6)
    .from('.hero__cta .btn', { autoAlpha: 0, y: 18, duration: .8, stagger: .08 }, .7)
    .from('.hero__scroll', { autoAlpha: 0, scaleY: 0, transformOrigin: 'top', duration: .8 }, 1)
    .from('.facts__card', { y: 80, autoAlpha: 0, duration: 1.2 }, .8)
    .from('.facts__card li', { y: 22, autoAlpha: 0, duration: .9, stagger: .07 }, 1)
    .add(() => $$('.facts [data-count]').forEach((el, k) => countUp(el, k * .1)), 1.05);

  /* ---------- abertura (≈3 s; ao voltar no site, ≈1,7 s; clique pula) ---------- */
  if (intro) {
    root.style.overflow = 'hidden';
    const f = $('.intro__f'), ring = $('.intro__ring');
    const fl = f.getTotalLength(), rl = 2 * Math.PI * 226;
    gsap.set(f, { strokeDasharray: fl, strokeDashoffset: fl });
    gsap.set(ring, { strokeDasharray: rl, strokeDashoffset: rl, rotate: -90, transformOrigin: '50% 50%' });
    const seen = (() => { try { return sessionStorage.getItem('fl-intro'); } catch (e) { return null; } })();
    const done = () => { intro.remove(); root.style.overflow = ''; try { sessionStorage.setItem('fl-intro', 1); } catch (e) {} };
    const tl = gsap.timeline({ onComplete: done });
    tl.from('.intro__disc', { scale: 0, transformOrigin: '50% 50%', duration: .7, ease: 'back.out(1.6)' }, .05)
      .to(ring, { strokeDashoffset: 0, duration: 1, ease: 'power3.inOut' }, .25)
      .to(f, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, .4)
      .from('.intro__handle', { scaleY: 0, duration: .7, ease: 'expo.out' }, .4)
      .from('.intro__name span', { yPercent: 110, duration: .8, stagger: .04, ease: 'expo.out' }, .9)
      .from('.intro__sub', { autoAlpha: 0, y: 8, duration: .8, ease: 'expo.out' }, 1.15)
      .to('.intro__c', { scale: .9, autoAlpha: 0, duration: .45, ease: 'power3.in' }, 1.9)
      .to('.intro__handle', { rotate: (i) => (i ? -90 : 90), duration: .35, ease: 'back.in(2)' }, 1.9)
      .to('.intro__door--l', { rotateY: -100, duration: 1.1, ease: 'expo.inOut' }, 2.1)
      .to('.intro__door--r', { rotateY: 100, duration: 1.1, ease: 'expo.inOut' }, 2.1)
      .to('.intro', { autoAlpha: 0, duration: .35 }, 2.85)
      .add(() => heroTl.play(), 2.3);
    if (seen) tl.timeScale(1.8);
    intro.addEventListener('click', () => tl.progress(1));
  } else heroTl.play();

  /* ---------- capa ao rolar ---------- */
  gsap.to('.hero__bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo('.hero__in', { y: 0, opacity: 1 }, { y: -70, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.hero', start: 'center center', end: 'bottom top', scrub: true } });

  /* ---------- títulos palavra por palavra ---------- */
  const css = document.createElement('style');
  css.textContent = '.wm{display:inline-block;overflow:hidden;vertical-align:top;padding:.1em 0 .12em;margin:-.1em 0 -.12em}.w{display:inline-block}';
  document.head.append(css);
  document.fonts.ready.then(() => {
    $$('[data-split]').forEach(el => {
      const s = new SplitText(el, { type: 'words', wordsClass: 'w' });
      s.words.forEach(w => { const m = document.createElement('span'); m.className = 'wm'; w.parentNode.insertBefore(m, w); m.append(w); });
      gsap.from(s.words, { yPercent: 115, duration: 1, stagger: .04, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    // manifesto: cada palavra acende conforme a rolagem
    const m = new SplitText('#manif', { type: 'words', wordsClass: 'mw' });
    gsap.to(m.words, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.manif', start: 'top 78%', end: 'bottom 55%', scrub: .3 } });
    ScrollTrigger.refresh();
  });

  /* ---------- etiquetas e textos ---------- */
  $$('main .tag').forEach(t => gsap.from(t, { autoAlpha: 0, x: -16, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: t, start: 'top 92%', once: true } }));
  gsap.set('.rv', { autoAlpha: 0 });
  ScrollTrigger.batch('.rv', {
    start: 'top 90%', once: true,
    onEnter: b => gsap.fromTo(b, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, stagger: .08, ease: 'expo.out' }),
  });

  /* ---------- fotos que se revelam + parallax leve ---------- */
  $$('.clip').forEach(f => gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f.parentElement, start: 'top 82%', once: true } }));
  $$('[data-par]').forEach(img => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

  // sobre: a segunda foto entra como uma gaveta, o selo gira e a fita métrica se estica
  const ab = { trigger: '.about', start: 'top 70%', once: true };
  gsap.from('.about__sub', { x: 70, autoAlpha: 0, duration: 1.3, ease: 'expo.out', delay: .35, scrollTrigger: ab });
  gsap.from('.seal', { scale: 0, rotate: -120, duration: 1.1, ease: 'back.out(1.6)', delay: .5, scrollTrigger: ab });
  gsap.fromTo('.about__tape', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power2.inOut', delay: .9, scrollTrigger: ab });

  // régua do manifesto desliza com a rolagem, cada uma para um lado
  gsap.fromTo('.ruler--t .ruler__track', { x: 0 }, { x: -200, ease: 'none', scrollTrigger: { trigger: '.manif', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.ruler--b .ruler__track', { x: -200 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.manif', start: 'top bottom', end: 'bottom top', scrub: true } });

  // planta: as paredes se desenham e os móveis surgem
  const walls = $$('#planSvg .wall, #planSvg .win');
  walls.forEach(w => { const l = w.getTotalLength ? w.getTotalLength() : 1000; gsap.set(w, { strokeDasharray: l, strokeDashoffset: l }); });
  const pt = { trigger: '.plan__grid', start: 'top 75%', once: true };
  gsap.to(walls, { strokeDashoffset: 0, duration: 1.5, stagger: .1, ease: 'power2.inOut', scrollTrigger: pt, onComplete: () => gsap.set(walls, { clearProps: 'strokeDasharray,strokeDashoffset' }) });
  gsap.from('#planSvg .fur', { autoAlpha: 0, duration: .6, stagger: { each: .012, from: 'random' }, ease: 'power2.out', delay: .7, scrollTrigger: pt });
  gsap.from('#planSvg .lbl, #planSvg .door', { autoAlpha: 0, duration: .7, stagger: .04, delay: 1.1, scrollTrigger: pt });
  gsap.from('.plan__card', { x: 50, autoAlpha: 0, duration: 1.2, ease: 'expo.out', delay: .25, scrollTrigger: pt });

  // antes e depois: a linha varre a foto sozinha na primeira vez
  if (window.flobCmp) {
    const o = { v: 92 }; window.flobCmp(92);
    gsap.to(o, { v: 50, duration: 1.6, ease: 'power3.inOut', delay: .2, onUpdate: () => { if (!$('#cmp').dataset.touched) window.flobCmp(o.v); }, scrollTrigger: { trigger: '#cmp', start: 'top 72%', once: true } });
  }
  gsap.from('.ba__mini figure', { y: 30, autoAlpha: 0, duration: .9, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.ba__mini', start: 'top 94%', once: true } });

  // processo: a fita dourada se enche com a rolagem e acende cada etapa
  const vert = matchMedia('(max-width: 900px)').matches;
  const tls = $$('.tl__s');
  gsap.fromTo('.tl__fill', { [vert ? 'scaleY' : 'scaleX']: 0 }, { [vert ? 'scaleY' : 'scaleX']: 1, ease: 'none',
    scrollTrigger: { trigger: '.tl', start: vert ? 'top 70%' : 'top 75%', end: vert ? 'bottom 60%' : 'bottom 45%', scrub: .4,
      onUpdate: s => tls.forEach((el, i) => el.classList.toggle('is-on', s.progress >= (vert ? i / (tls.length - 1) * .92 : i / (tls.length - 1)) - .02)) } });
  gsap.from(tls, { y: 30, autoAlpha: 0, duration: .9, stagger: .09, ease: 'expo.out', scrollTrigger: { trigger: '.tl', start: 'top 85%', once: true } });

  // celulares em cascata
  gsap.set('.phone', { transition: 'none' });
  gsap.from('.phone', { y: 100, rotate: (i) => [-7, 0, 7][i], autoAlpha: 0, duration: 1.2, stagger: .1, ease: 'expo.out', onComplete: () => gsap.set('.phone', { clearProps: 'transition,transform' }), scrollTrigger: { trigger: '.phones', start: 'top 85%', once: true } });

  // avaliações: o placar sobe e conta
  ScrollTrigger.create({ trigger: '.score', start: 'top 85%', once: true, onEnter: () => $$('.score [data-count]').forEach(el => countUp(el)) });

  // orçamento: monograma desliza e os ambientes surgem
  gsap.from('.qside__mark', { x: 70, y: 50, rotate: 12, autoAlpha: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.qcard', start: 'top 78%', once: true } });
  gsap.from('.qchips label', { y: 14, autoAlpha: 0, duration: .6, stagger: .035, ease: 'expo.out', delay: .25, scrollTrigger: { trigger: '.qcard', start: 'top 78%', once: true } });

  // contato
  gsap.fromTo('.visit__photo', { clipPath: 'inset(0 0 100% 0 round 14px)' }, { clipPath: 'inset(0 0 0% 0 round 14px)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: '.visit', start: 'top 78%', once: true } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
