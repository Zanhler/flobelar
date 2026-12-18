/* Flobelar — interações (funcionam com ou sem o GSAP) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const WA = '5582993353630';
  const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

  /* ---------- vídeo da capa: tríptico no desktop, vertical no celular ---------- */
  const hv = $('.hero__vid');
  const mob = matchMedia('(max-width: 700px), (orientation: portrait) and (max-width: 1000px)').matches;
  hv.poster = mob ? 'video/capa-m.jpg' : 'video/capa.jpg';
  hv.src = mob ? hv.dataset.srcM : hv.dataset.srcD;
  if (reduced) hv.removeAttribute('autoplay'); else hv.play().catch(() => {});

  /* ---------- topo ---------- */
  const top = $('#top');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    top.classList.toggle('is-solid', y > 60);
    top.classList.toggle('is-hidden', y > 620 && y > lastY);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- celular: barra de atalhos + menu em gaveta ---------- */
  const tick = () => { try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} };
  const sheet = $('#sheet'), dockMenu = $('#dockMenu');
  let menuOn = false;
  const menu = (open) => {
    menuOn = open;
    body.classList.toggle('menu-on', open);
    dockMenu.setAttribute('aria-expanded', open);
    dockMenu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    sheet.inert = !open; sheet.style.transition = ''; sheet.style.transform = '';
    if (open) sheet.scrollTop = 0;
    body.style.overflow = open ? 'hidden' : '';
  };
  sheet.inert = true;
  dockMenu.addEventListener('click', () => { tick(); menu(!menuOn); });
  $('#scrim').addEventListener('click', () => menu(false));
  $$('a', sheet).forEach(a => a.addEventListener('click', () => menu(false)));
  $$('#dock a').forEach(a => a.addEventListener('click', () => menuOn && menu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menuOn) menu(false); });
  // a gaveta fecha ao ser arrastada para baixo
  let sy = null, sdy = 0;
  sheet.addEventListener('touchstart', e => { sy = sheet.scrollTop <= 0 ? e.touches[0].clientY : null; sdy = 0; }, { passive: true });
  sheet.addEventListener('touchmove', e => {
    if (sy === null) return;
    sdy = e.touches[0].clientY - sy;
    if (sdy > 0) { sheet.style.transition = 'none'; sheet.style.transform = `translateY(${sdy}px)`; }
  }, { passive: true });
  sheet.addEventListener('touchend', () => { sheet.style.transition = ''; if (sdy > 70) menu(false); else sheet.style.transform = ''; sy = null; sdy = 0; });
  // com o teclado aberto a barra sai da frente dos campos
  addEventListener('focusin', e => { if (e.target.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]), textarea')) body.classList.add('kb'); });
  addEventListener('focusout', () => body.classList.remove('kb'));
  // deslizar o dedo para os lados: dir = 1 (próximo) ou -1 (anterior)
  const swipe = (node, fn) => {
    let x0 = null, y0 = 0;
    node.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    node.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) fn(dx < 0 ? 1 : -1);
    }, { passive: true });
  };
  const links = $$('.nav a[href^="#"], .dock a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-cur', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- botões magnéticos ---------- */
  if (fine && !reduced) $$('.mag').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    b.addEventListener('mouseleave', () => { b.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1), color .45s, background .45s'; b.style.transform = ''; setTimeout(() => (b.style.transition = ''), 600); });
  });

  /* ---------- régua do manifesto: números a cada 10 cm ---------- */
  $$('.ruler__track').forEach(t => {
    const n = Math.ceil((innerWidth + 400) / 100) + 2;
    t.innerHTML = Array.from({ length: n }, (_, k) => `<span style="left:${k * 100}px">${k * 10}</span>`).join('');
  });

  /* ---------- ambientes: planta interativa ---------- */
  const REG = [
    { id: 'coz', lbl: 'Cozinha', k: 'Cozinha planejada', t: 'Cozinhas que unem função e aconchego',
      p: 'Da linha premium em provençal às cozinhas compactas de apartamento: bancadas e ilhas em quartzo, eletros embutidos, nichos iluminados e gavetas que aproveitam cada centímetro.',
      s: ['Linha premium', 'Provençal', 'Ilha em quartzo', 'Torre de eletros', 'Adega'],
      img: ['img/cozinha-premium.jpg', 'img/depois.jpg', 'img/f-cozinha-cinza.jpg', 'img/f-cozinha-compacta.jpg'],
      q: ['Empresa confiável, excelente custo-benefício e ótima qualidade. Fizeram minha casa completa!', 'Layse Calheiros Baracho'], w: 'uma cozinha planejada' },
    { id: 'sala', lbl: 'Sala', k: 'Sala & home theater', t: 'Salas para viver bons momentos em família',
      p: 'Mais do que móveis, um espaço para receber quem você ama: painéis ripados com LED, racks suspensos, nichos iluminados e divisórias vazadas.',
      s: ['Painel ripado', 'LED embutido', 'Rack suspenso', 'Divisória vazada', 'Aparador'],
      img: ['img/m-home.jpg', 'img/sala-freijo.jpg', 'img/f-jantar.jpg', 'img/m-sala-painel.jpg'],
      q: ['Ótimo serviço do começo ao fim, desde a solicitação do orçamento até a entrega e montagem. Amei o resultado!', 'Luana Lima'], w: 'a sala / home theater' },
    { id: 'suite', lbl: 'Suíte', k: 'Quarto de casal', t: 'Suítes com cabeceira, luz e muito armário',
      p: 'Cabeceiras em painel amadeirado com LED, criados-mudos suspensos, guarda-roupas do chão ao teto e bancadas de apoio, tudo desenhado para o seu quarto.',
      s: ['Cabeceira com LED', 'Criado suspenso', 'Guarda-roupa', 'Bancada de apoio'],
      img: ['img/m-suite.jpg', 'img/f-suite.jpg', 'img/f-quarto-verde.jpg'],
      q: ['Os móveis ficaram excelentes e superaram minhas expectativas. A entrega aconteceu no prazo combinado.', 'Cleiton Ramos'], w: 'o quarto de casal' },
    { id: 'closet', lbl: 'Closet', k: 'Closet', t: 'Closets com tudo à vista e no lugar',
      p: 'Prateleiras, cabideiros, gaveteiros, portas espelhadas e perfil de LED no teto: o closet é planejado a partir das suas roupas, sapatos e rotina.',
      s: ['Perfil de LED', 'Prateleiras', 'Gaveteiros', 'Portas espelhadas'],
      img: ['img/f-closet.jpg', 'img/f-adega.jpg', 'img/f-provencal.jpg', 'img/f-provencal-2.jpg'],
      q: ['Excelentes profissionais, móveis de qualidade e entrega no prazo estabelecido.', 'Andressa Rodrigues'], w: 'um closet' },
    { id: 'kids', lbl: 'Quarto infantil', k: 'Quarto infantil', t: 'Quartos que crescem com as crianças',
      p: 'Dois irmãos num só quarto, quarto de bebê em curvas, portas em arco com muxarabi: camas com gavetas, escrivaninhas e muito espaço para guardar, aproveitando cada cantinho.',
      s: ['Cama com gavetas', 'Escrivaninha dupla', 'Curvas', 'Muxarabi'],
      img: ['img/f-irmaos.jpg', 'img/f-quarto-menina.jpg', 'img/f-muxarabi.jpg', 'img/f-irmaos-mesa.jpg'],
      q: ['O trabalho do montador Vitor foi excelente, demonstrando grande profissionalismo.', 'Larissa Lopes'], w: 'o quarto infantil' },
    { id: 'banho', lbl: 'Banho', k: 'Banheiro', t: 'Banheiros com gabinete sob medida',
      p: 'Gabinetes e bancadas planejados para o tamanho exato do seu banheiro, com espelho, nichos e iluminação pensados para o dia a dia.',
      s: ['Gabinete suspenso', 'Bancada', 'Espelho', 'Nichos'],
      img: ['img/f-banheiro.jpg', 'img/f-banheiro-2.jpg'],
      q: ['Muito rápido desde o orçamento até o cumprimento do contrato. O Eduardo é atencioso.', 'Roberto Conrado'], w: 'o banheiro' },
    { id: 'office', lbl: 'Home office', k: 'Home office & comercial', t: 'Escritórios e espaços comerciais',
      p: 'Bancadas de trabalho, estantes com spots e marcenaria completa para apartamentos compactos e de investimento, como as montagens do Edifício Spot, na Ponta Verde.',
      s: ['Bancada de trabalho', 'Estante com spots', 'Comercial', 'Studio compacto'],
      img: ['img/f-escritorio.jpg', 'img/f-freijo.jpg', 'img/f-spot-dentro.jpg', 'img/f-studio.jpg'],
      q: null, w: 'um home office / espaço comercial' },
    { id: 'varanda', lbl: 'Varanda', k: 'Área externa', t: 'Varandas com móveis em corda náutica',
      p: 'Toda a linha de móveis em corda náutica para varandas e áreas de lazer, além de cozinhas e coberturas planejadas com vista, como na Praia do Francês.',
      s: ['Corda náutica', 'Poltronas', 'Mesa de centro', 'Cobertura'],
      img: ['img/m-corda.jpg', 'img/f-adega-mar.jpg', 'img/f-vista.jpg'],
      q: null, w: 'a área externa (corda náutica)' },
  ];
  const svg = $('#planSvg'), NS = 'http://www.w3.org/2000/svg';
  const el = (tag, at, parent) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); parent && parent.append(n); return n; };
  // cômodos: [x, y, w, h, centro do rótulo]
  const ROOMS = {
    suite: [20, 20, 240, 190, 140, 196], closet: [260, 20, 110, 105, 315, 114], banho: [260, 125, 110, 85, 292, 200],
    kids: [370, 20, 190, 190, 465, 154], office: [560, 20, 220, 230, 670, 236], coz: [20, 250, 240, 250, 140, 486],
    sala: [260, 250, 380, 250, 420, 486], varanda: [640, 250, 140, 250, 710, 486],
  };
  const groups = {};
  REG.forEach(r => {
    const [x, y, w, h, lx, ly] = ROOMS[r.id];
    const g = el('g', { class: 'rg', 'data-r': r.id, tabindex: 0, role: 'button', 'aria-label': r.k }, svg);
    el('rect', { class: 'room', x, y, width: w, height: h }, g);
    groups[r.id] = g;
    g._lbl = [lx, ly];
  });
  const F = (id, tag, at) => el(tag, Object.assign({ class: 'fur' }, at), groups[id]);
  // suíte: cama, travesseiros, cabeceira, criados
  F('suite', 'rect', { x: 78, y: 72, width: 124, height: 104, rx: 4 });
  F('suite', 'rect', { x: 86, y: 78, width: 50, height: 18, rx: 4 }); F('suite', 'rect', { x: 144, y: 78, width: 50, height: 18, rx: 4 });
  F('suite', 'path', { d: 'M70 64H210' , 'stroke-width': 4 });
  F('suite', 'rect', { x: 44, y: 70, width: 26, height: 22, rx: 2 }); F('suite', 'rect', { x: 210, y: 70, width: 26, height: 22, rx: 2 });
  F('suite', 'path', { d: 'M78 120H202' });
  // closet: prateleiras em U
  F('closet', 'path', { d: 'M272 112V32H358V112M286 32V112M344 32V112M272 50H286M272 68H286M272 86H286M344 50H358M344 68H358M344 86H358' });
  // banho: bancada, cuba, box
  F('banho', 'rect', { x: 268, y: 133, width: 58, height: 22, rx: 2 }); F('banho', 'ellipse', { cx: 297, cy: 144, rx: 12, ry: 7 });
  F('banho', 'path', { d: 'M332 160H362V204H332ZM332 160L362 204' });
  // quarto infantil: duas camas, escrivaninha dupla
  F('kids', 'rect', { x: 384, y: 36, width: 50, height: 96, rx: 4 }); F('kids', 'rect', { x: 496, y: 36, width: 50, height: 96, rx: 4 });
  F('kids', 'rect', { x: 390, y: 42, width: 38, height: 16, rx: 3 }); F('kids', 'rect', { x: 502, y: 42, width: 38, height: 16, rx: 3 });
  F('kids', 'path', { d: 'M384 110H434M496 110H546' });
  F('kids', 'rect', { x: 430, y: 176, width: 70, height: 22, rx: 2 }); F('kids', 'circle', { cx: 448, cy: 172, r: 6 }); F('kids', 'circle', { cx: 482, cy: 172, r: 6 });
  // home office: bancada em L, cadeira, estante
  F('office', 'path', { d: 'M578 36H764V150H738V62H578Z' }); F('office', 'circle', { cx: 660, cy: 84, r: 12 });
  F('office', 'rect', { x: 578, y: 196, width: 120, height: 14, rx: 2 }); F('office', 'path', { d: 'M608 196V210M638 196V210M668 196V210' });
  // cozinha: bancada em L, cooktop, ilha, banquetas, geladeira
  F('coz', 'path', { d: 'M30 262H220V292H62V410H30Z' }); F('coz', 'circle', { cx: 120, cy: 277, r: 6 }); F('coz', 'circle', { cx: 140, cy: 277, r: 6 });
  F('coz', 'rect', { x: 222, y: 262, width: 30, height: 34, rx: 2 });
  F('coz', 'rect', { x: 100, y: 350, width: 116, height: 48, rx: 3 });
  F('coz', 'circle', { cx: 118, cy: 414, r: 7 }); F('coz', 'circle', { cx: 158, cy: 414, r: 7 }); F('coz', 'circle', { cx: 198, cy: 414, r: 7 });
  // sala: painel ripado, rack, sofá, mesa de centro, jantar redondo
  F('sala', 'path', { d: 'M296 262H456' + Array.from({ length: 17 }, (_, k) => `M${298 + k * 9.6} 262V272`).join(''), 'stroke-width': 2 });
  F('sala', 'rect', { x: 308, y: 276, width: 136, height: 12, rx: 2 });
  F('sala', 'path', { d: 'M318 372H452V418H318ZM318 384H452M318 372V418' });
  F('sala', 'circle', { cx: 385, cy: 338, r: 16 });
  F('sala', 'circle', { cx: 566, cy: 392, r: 30 });
  [0, 60, 120, 180, 240, 300].forEach(a => F('sala', 'circle', { cx: 566 + Math.cos(a * Math.PI / 180) * 44, cy: 392 + Math.sin(a * Math.PI / 180) * 44, r: 7 }));
  // varanda: poltronas de corda náutica e mesa
  F('varanda', 'circle', { cx: 684, cy: 318, r: 18 }); F('varanda', 'circle', { cx: 740, cy: 318, r: 18 });
  F('varanda', 'circle', { cx: 712, cy: 366, r: 13 }); F('varanda', 'circle', { cx: 688, cy: 448, r: 10 });
  // paredes, portas e janelas por cima dos cômodos
  const W = el('g', { class: 'walls', 'pointer-events': 'none' }, svg);
  el('rect', { class: 'wall', x: 20, y: 20, width: 760, height: 480 }, W);
  el('path', { class: 'wall wall--in', d: 'M20 210H200M236 210H300M336 210H470M506 210H560 M260 20V60M260 96V210 M260 125H370 M370 20V210 M560 20V214 M20 250H180M230 250H260 M560 250H780 M260 250V330M260 420V500 M640 250V290M640 460V500' }, W);
  el('path', { class: 'win', d: 'M80 20H190M420 20H510M780 60V180M20 320V430' }, W);
  el('path', { class: 'win', d: 'M640 290V460', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, W);
  el('path', { class: 'door', d: 'M780 270V480', 'stroke-width': 2, 'stroke-dasharray': '2 6' }, W);
  el('path', { class: 'door', d: 'M200 210A36 36 0 0 0 236 174 M300 210A36 36 0 0 0 336 174 M470 210A36 36 0 0 0 506 174 M260 60A36 36 0 0 1 296 96 M560 214A32 32 0 0 1 592 246 M180 250A50 50 0 0 1 230 300' }, W);
  // rótulos e pulsos
  REG.forEach(r => {
    const g = groups[r.id], [lx, ly] = g._lbl, [x, y, w, h] = ROOMS[r.id];
    el('text', { class: 'lbl', x: lx, y: ly, 'text-anchor': 'middle' }, g).textContent = r.lbl;
    el('circle', { class: 'dot', cx: x + w / 2, cy: y + h / 2, r: 4 }, g);
  });

  const pills = $('#planPills'), card = $('#planCard'), img = $('#planImg'), thumbs = $('#planThumbs');
  REG.forEach(r => { const p = document.createElement('button'); p.textContent = r.lbl; p.dataset.r = r.id; p.setAttribute('role', 'tab'); pills.append(p); });
  let shown = '';
  const swapImg = src => {
    if (shown === src) return;
    shown = src;
    img.classList.add('is-swap');
    setTimeout(() => { img.onload = () => img.classList.remove('is-swap'); img.src = src; if (img.complete) img.classList.remove('is-swap'); }, 220);
    $$('button', thumbs).forEach(b => b.classList.toggle('is-on', b.dataset.src === src));
  };
  let cur = -1, auto = true, autoT;
  const setRoom = (k, user) => {
    if (user) { auto = false; clearTimeout(autoT); }
    if (k === cur || k < 0) return;
    cur = k; const r = REG[k];
    $$('.rg', svg).forEach(g => g.classList.toggle('is-on', g.dataset.r === r.id));
    $$('[data-r]', pills).forEach(b => { const on = b.dataset.r === r.id; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
    card.classList.add('is-swap');
    setTimeout(() => {
      $('#planK').textContent = r.k; $('#planT').textContent = r.t; $('#planP').textContent = r.p;
      $('#planS').innerHTML = r.s.map(x => `<li>${x}</li>`).join('');
      $('#planQ').innerHTML = r.q ? `“${r.q[0]}”<cite>${r.q[1]} · Google</cite>` : '';
      $('#planCta').href = wa(`Olá, Flobelar! Vi o site e gostaria de um orçamento para ${r.w}.`);
      img.alt = r.t;
      thumbs.innerHTML = r.img.length > 1 ? r.img.map(s => `<button data-src="${s}" aria-label="Ver outra foto"><img src="${s}" alt="" loading="lazy"></button>`).join('') : '';
      swapImg(r.img[0]);
      card.classList.remove('is-swap');
    }, 260);
    const pb = $(`[data-r="${r.id}"]`, pills); if (pb && pills.offsetParent) pills.scrollTo({ left: pb.offsetLeft - 16, behavior: 'smooth' });
  };
  thumbs.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; auto = false; clearTimeout(autoT); swapImg(b.dataset.src); });
  swipe($('.plan__ph'), dir => {
    const a = REG[cur].img; if (a.length < 2) return;
    auto = false; clearTimeout(autoT);
    swapImg(a[(a.indexOf(shown) + dir + a.length) % a.length]);
  });
  REG.forEach(r => { const i = new Image(); i.src = r.img[0]; });
  const idx = id => REG.findIndex(r => r.id === id);
  $$('.rg', svg).forEach(g => {
    g.addEventListener('click', () => { tick(); setRoom(idx(g.dataset.r), true); });
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setRoom(idx(g.dataset.r), true); } });
    if (fine) g.addEventListener('mouseenter', () => setRoom(idx(g.dataset.r), true));
  });
  pills.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) setRoom(idx(b.dataset.r), true); });
  setRoom(0);
  // passeia sozinha pelos cômodos até a pessoa interagir
  const runAuto = () => { if (!auto || reduced) return; autoT = setTimeout(() => { if (auto) { setRoom((cur + 1) % REG.length); runAuto(); } }, 4200); };
  new IntersectionObserver(([e]) => { clearTimeout(autoT); if (e.isIntersecting) runAuto(); }, { threshold: .4 }).observe(card);

  /* ---------- antes e depois ---------- */
  const cmp = $('#cmp'), range = $('#cmpRange');
  const setP = v => cmp.style.setProperty('--p', v + '%');
  range.addEventListener('input', () => { setP(range.value); cmp.dataset.touched = 1; });
  // arrasto direto na foto: no toque só o movimento horizontal mexe na linha, o vertical continua rolando a página
  let drag = false, lock = false, px = 0, py = 0;
  const cmpMove = e => {
    const r = cmp.getBoundingClientRect(), v = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
    range.value = v; setP(v); cmp.dataset.touched = 1;
  };
  cmp.addEventListener('pointerdown', e => {
    drag = true; lock = e.pointerType === 'mouse'; px = e.clientX; py = e.clientY;
    try { cmp.setPointerCapture(e.pointerId); } catch (x) {}
    if (lock) cmpMove(e);
  });
  cmp.addEventListener('pointermove', e => {
    if (!drag) return;
    if (!lock) { const dx = Math.abs(e.clientX - px), dy = Math.abs(e.clientY - py); if (dy > 8 && dy > dx) { drag = false; return; } if (dx < 8 || dx <= dy) return; lock = true; }
    cmpMove(e);
  });
  ['pointerup', 'pointercancel'].forEach(t => cmp.addEventListener(t, () => (drag = false)));
  window.flobCmp = (v) => { range.value = v; setP(v); };

  /* ---------- vídeos nos celulares: só um toca por vez ---------- */
  const phones = $$('.phone');
  const vids = phones.map(p => $('video', p));
  let act = 1, inView = false;
  const setPhone = (k, sound) => {
    act = k;
    phones.forEach((p, j) => {
      const v = vids[j], on = j === k;
      p.classList.toggle('is-play', on);
      if (on && inView && !reduced) { v.play().catch(() => {}); }
      else { v.pause(); v.muted = true; p.classList.remove('is-sound'); }
    });
    if (sound !== undefined) { vids[k].muted = !sound; phones[k].classList.toggle('is-sound', sound); if (sound) { vids[k].currentTime = 0; vids[k].play().catch(() => {}); } }
  };
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; setPhone(act); }, { threshold: .3 }).observe($('.phones'));
  // celular: os vídeos viram uma fila para deslizar; toca o que estiver no centro
  const row = $('.phones'), strip = matchMedia('(max-width: 600px)').matches;
  const centre = (k, smooth) => row.scrollTo({ left: phones[k].offsetLeft - (row.clientWidth - phones[k].offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
  if (strip) {
    centre(1); addEventListener('load', () => centre(1));
    let st;
    row.addEventListener('scroll', () => {
      clearTimeout(st);
      st = setTimeout(() => {
        const c = row.scrollLeft + row.clientWidth / 2; let best = 0, bd = 1e9;
        phones.forEach((p, j) => { const d = Math.abs(p.offsetLeft + p.offsetWidth / 2 - c); if (d < bd) { bd = d; best = j; } });
        if (best !== act) setPhone(best);
      }, 110);
    }, { passive: true });
  }
  phones.forEach((p, k) => {
    $('.phone__frame', p).addEventListener('click', () => { setPhone(k, k !== act || vids[k].muted); if (strip) centre(k, true); });
    if (fine && !reduced) {
      p.addEventListener('mouseenter', () => { if (k !== act) setPhone(k); });
      p.addEventListener('mousemove', e => {
        const r = p.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
        p.style.transform = `rotateY(${dx * 12}deg) rotateX(${-dy * 8}deg)`;
      });
      p.addEventListener('mouseleave', () => (p.style.transform = ''));
    }
  });
  setPhone(1);

  /* ---------- depoimentos ---------- */
  const tqs = $$('.tq__i'), tqDots = $('#tqDots'), tqBar = $('#tqBar');
  let tc = 0, tTimer, tIn = false;
  tqs.forEach((_, k) => { const b = document.createElement('button'); b.setAttribute('aria-label', `Depoimento ${k + 1}`); b.addEventListener('click', () => goTq(k)); tqDots.append(b); });
  function goTq(n) {
    tc = (n + tqs.length) % tqs.length;
    tqs.forEach((t, j) => t.classList.toggle('is-on', j === tc));
    [...tqDots.children].forEach((d, j) => d.classList.toggle('is-on', j === tc));
    tqBar.classList.remove('is-run'); clearTimeout(tTimer);
    if (tIn && !reduced) { void tqBar.offsetWidth; tqBar.classList.add('is-run'); tTimer = setTimeout(() => goTq(tc + 1), 7000); }
  }
  $('#tqPrev').addEventListener('click', () => goTq(tc - 1));
  $('#tqNext').addEventListener('click', () => goTq(tc + 1));
  swipe($('#tq'), dir => goTq(tc + dir));
  new IntersectionObserver(([e]) => { tIn = e.isIntersecting; goTq(tc); }, { threshold: .3 }).observe($('#tq'));

  /* ---------- orçamento → WhatsApp ---------- */
  const form = $('#qform'), qs = $$('.qstep', form), side = $$('#qSteps li');
  const err1 = $('#qErr1'), err2 = $('#qErr2');
  const goQ = n => {
    qs.forEach((s, k) => s.classList.toggle('is-on', k === n));
    side.forEach((li, k) => { li.classList.toggle('is-on', k === n); li.classList.toggle('is-done', k < n); });
    if (n === 1 && fine) setTimeout(() => form.nome.focus({ preventScroll: true }), 100);
    // no celular as etapas têm alturas diferentes: volta o começo do formulário para a tela
    const y = form.getBoundingClientRect().top;
    if (!fine && (y < 70 || y > innerHeight * .55)) scrollBy({ top: y - 84, behavior: 'smooth' });
  };
  $('#qNext').addEventListener('click', () => {
    if (!$$('input[name="q"]:checked', form).length) { err1.textContent = 'Escolha pelo menos um ambiente.'; return; }
    err1.textContent = ''; goQ(1);
  });
  $$('input[name="q"]', form).forEach(i => i.addEventListener('change', () => (err1.textContent = '')));
  $('#qBack').addEventListener('click', () => goQ(0));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome = form.nome.value.trim(), field = form.nome.closest('.qfield');
    if (!nome) { field.classList.add('has-err'); err2.textContent = 'Informe seu nome.'; form.nome.focus(); return; }
    field.classList.remove('has-err'); err2.textContent = '';
    const q = $$('input[name="q"]:checked', form).map(i => i.value);
    const lines = [
      `Olá, Flobelar! Meu nome é ${nome}.`,
      'Gostaria de um orçamento de móveis planejados.',
      `Ambientes: ${q.join(', ')}`,
      `Imóvel: ${$('input[name="sit"]:checked', form).value}`,
      `Projeto: ${$('input[name="arq"]:checked', form).value}`,
      form.bairro.value.trim() ? `Bairro/cidade: ${form.bairro.value.trim()}` : '',
      form.msg.value.trim() ? `Obs.: ${form.msg.value.trim()}` : '',
    ].filter(Boolean);
    side.forEach((li, k) => { li.classList.toggle('is-on', k === 2); li.classList.toggle('is-done', k < 2); });
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
  });

  /* ---------- mapa: só move depois do clique ---------- */
  $('#mapShield').addEventListener('click', () => {
    const map = $('#map'), f = document.createElement('iframe');
    f.title = 'Mapa — Flobelar Móveis Planejados'; f.src = map.dataset.src; f.referrerPolicy = 'no-referrer-when-downgrade';
    map.append(f); map.classList.add('is-live');
  });

  /* ---------- aberto agora (horário de Maceió) ---------- */
  const status = $('#status'), topSt = $('#topSt');
  const H = { 0: null, 1: [540, 1020], 2: [540, 1020], 3: [540, 1020], 4: [540, 1020], 5: [540, 1020], 6: null };
  const fmt = m => `${Math.floor(m / 60)}h`;
  const upd = () => {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Maceio', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const g = t => p.find(x => x.type === t)?.value;
    const d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
    const m = (+g('hour') % 24) * 60 + +g('minute');
    const h = H[d], open = h && m >= h[0] && m < h[1];
    let txt;
    if (open) txt = `Aberto agora · fecha às ${fmt(h[1])}`;
    else if (h && m < h[0]) txt = `Fechado · abre hoje às ${fmt(h[0])}`;
    else { let n = (d + 1) % 7, k = 1; while (!H[n]) { n = (n + 1) % 7; k++; } txt = `Fechado · abre ${k === 1 ? 'amanhã' : ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][n]} às ${fmt(H[n][0])}`; }
    $$('.status').forEach(s => { s.classList.toggle('is-open', !!open); s.classList.toggle('is-closed', !open); $('span', s).textContent = txt; });
    topSt.classList.toggle('is-open', !!open); $('b', topSt).textContent = open ? 'Aberto agora' : 'Fechado agora';
    $$('#hours li').forEach(li => li.classList.toggle('is-today', li.dataset.d.split(',').map(Number).includes(d)));
  };
  upd(); setInterval(upd, 60000);
  $('#year').textContent = new Date().getFullYear();
})();
