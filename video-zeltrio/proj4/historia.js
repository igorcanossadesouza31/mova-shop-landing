// A história do Marcos em desenho animado (px da tela, 1080 × 1920). Personagens fictícios.
// Usa seg, mix, px, el, LOGO e CUE definidos em motor.js / legendas.js. Tudo a partir do tempo real t.

const NS = 'http://www.w3.org/2000/svg';
const sv = (pai, tag, at, html) => { const e = document.createElementNS(NS, tag); for (const k in (at || {})) e.setAttribute(k, at[k]); if (html != null) e.innerHTML = html; pai.appendChild(e); return e; };
const C = { pele: '#C98B63', pele2: '#8D5A3B', cabelo: '#2B1D16', cabelo2: '#4A2B1E', escuro: '#0A0E1A', parede: '#121929', parede2: '#0E1424', movel: '#1E2843', borda: '#2A3557', linha: '#25304A', texto: '#E8ECF6', apagado: '#93A0BB', roxo: '#8176FF', marca: '#5B4BF5', claro: '#C9CFDD' };
const deg = Math.PI / 180;

const root = document.getElementById('root');
const hist = document.createElementNS(NS, 'svg');
hist.setAttribute('viewBox', '0 0 1080 1920'); hist.setAttribute('width', '1080'); hist.setAttribute('height', '1920');
Object.assign(hist.style, { position: 'absolute', left: 0, top: 0, overflow: 'visible', fontFamily: "'Inter', sans-serif" });
root.insertBefore(hist, document.getElementById('nuvemPalco'));

// ---------------------------------------------------------------- personagem
// origem: base do pescoço. cabeça centrada em (0, -100). braços com ombro e cotovelo.
function personagem(pai, o) {
  const g = sv(pai, 'g');
  const corpo = sv(g, 'g');
  // cabelo de trás (Ana)
  if (o.cabeloLongo) sv(corpo, 'path', { d: 'M-88 -110 C-100 -200 100 -200 88 -110 L96 40 C60 60 -60 60 -96 40 Z', fill: o.corCabelo });
  // tronco
  sv(corpo, 'path', { d: 'M-104 30 C-104 0 -70 -6 -40 -8 L40 -8 C70 -6 104 0 104 30 L112 330 L-112 330 Z', fill: o.camisa });
  sv(corpo, 'path', { d: 'M-34 -8 L0 34 L34 -8 Z', fill: o.gola || 'rgba(255,255,255,0.18)' });
  sv(corpo, 'rect', { x: -22, y: -40, width: 44, height: 44, rx: 14, fill: o.pele });
  // braços: [lado] -> elementos
  const braco = lado => {
    const b = sv(g, 'g');
    const sup = sv(b, 'line', { stroke: o.camisa, 'stroke-width': 48, 'stroke-linecap': 'round' });
    const ante = sv(b, 'line', { stroke: o.pele, 'stroke-width': 38, 'stroke-linecap': 'round' });
    const mao = sv(b, 'circle', { r: 24, fill: o.pele });
    return { b, sup, ante, mao, lado };
  };
  const bE = braco(-1), bD = braco(1);
  // celular (na mão da direita da tela)
  const cel = sv(g, 'g');
  sv(cel, 'rect', { x: -38, y: -70, width: 76, height: 140, rx: 14, fill: C.escuro, stroke: C.borda, 'stroke-width': 4 });
  const telaCel = sv(cel, 'rect', { x: -30, y: -60, width: 60, height: 120, rx: 8, fill: '#172036' });
  const celLogo = sv(cel, 'g', { opacity: 0 }, LOGO(46).replace('<svg', '<svg x="-23" y="-23"'));
  const celBolhas = sv(cel, 'g');
  [[-20, -44, 34], [-6, -26, 30], [-20, -8, 38]].forEach(([x, y, w], i) => sv(celBolhas, 'rect', { x, y, width: w, height: 12, rx: 6, fill: i === 1 ? C.roxo : C.apagado }));
  const selo = sv(cel, 'g', { opacity: 0 });
  sv(selo, 'circle', { cx: 34, cy: -66, r: 24, fill: C.roxo });
  const seloTxt = sv(selo, 'text', { x: 34, y: -57, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: '#fff' }, '1');
  // xícara (na mão da esquerda da tela)
  const xic = sv(g, 'g', { opacity: 0 });
  sv(xic, 'rect', { x: -30, y: -36, width: 60, height: 66, rx: 10, fill: C.claro });
  sv(xic, 'path', { d: 'M30 -20 C52 -20 52 14 30 14', fill: 'none', stroke: C.claro, 'stroke-width': 9 });
  sv(xic, 'rect', { x: -30, y: -36, width: 60, height: 16, rx: 6, fill: C.roxo });
  const vapor = [0, 1].map(k => sv(xic, 'path', { d: `M${-10 + k * 20} -50 c -10 -16 10 -26 0 -44`, fill: 'none', stroke: C.apagado, 'stroke-width': 5, 'stroke-linecap': 'round' }));
  // cabeça
  const cab = sv(g, 'g');
  sv(cab, 'circle', { cx: -80, cy: -96, r: 18, fill: o.pele });
  sv(cab, 'circle', { cx: 80, cy: -96, r: 18, fill: o.pele });
  sv(cab, 'ellipse', { cx: 0, cy: -104, rx: 80, ry: 90, fill: o.pele });
  if (o.barba) sv(cab, 'path', { d: 'M-80 -104 C-80 -10 80 -10 80 -104 C70 -60 50 -40 0 -40 C-50 -40 -70 -60 -80 -104 Z', fill: o.corCabelo, opacity: 0.85 });
  sv(cab, 'path', { d: o.cabeloLongo ? 'M-84 -110 C-90 -210 90 -210 84 -110 C70 -150 20 -165 -10 -150 C-40 -165 -70 -150 -84 -110 Z' : 'M-82 -120 C-86 -200 86 -200 82 -120 C74 -150 40 -168 0 -160 C-40 -168 -74 -150 -82 -120 Z', fill: o.corCabelo });
  if (o.brinco) { sv(cab, 'circle', { cx: -82, cy: -70, r: 8, fill: C.roxo }); sv(cab, 'circle', { cx: 82, cy: -70, r: 8, fill: C.roxo }); }
  const olhos = [-28, 28].map(x => sv(cab, 'ellipse', { cx: x, cy: -104, rx: 10, ry: 12, fill: C.escuro }));
  const brilhos = [-28, 28].map(x => sv(cab, 'circle', { cx: x + 3, cy: -108, r: 3.2, fill: '#fff' }));
  const sobr = [-1, 1].map(s => sv(cab, 'rect', { x: -16, y: -5, width: 32, height: 10, rx: 5, fill: o.corCabelo }));
  const boca = sv(cab, 'path', { fill: '#5A1E1E', stroke: '#3A1414', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const suor = [0, 1].map(k => sv(cab, 'path', { d: 'M0 -14 C8 -2 10 6 0 10 C-10 6 -8 -2 0 -14 Z', fill: '#8FB8FF', opacity: 0 }));

  function arm(B, a1, a2, sx, sy) {
    const s = B.lado, L1 = 112, L2 = 104;
    const ox = s * 92, oy = 26;
    const ex = ox + s * L1 * Math.sin(a1 * deg), ey = oy + L1 * Math.cos(a1 * deg);
    const hx = ex + s * L2 * Math.sin((a1 + a2) * deg), hy = ey + L2 * Math.cos((a1 + a2) * deg);
    B.sup.setAttribute('x1', ox); B.sup.setAttribute('y1', oy); B.sup.setAttribute('x2', ex); B.sup.setAttribute('y2', ey);
    B.ante.setAttribute('x1', ex); B.ante.setAttribute('y1', ey); B.ante.setAttribute('x2', hx); B.ante.setAttribute('y2', hy);
    B.mao.setAttribute('cx', hx); B.mao.setAttribute('cy', hy);
    return [hx, hy];
  }
  // p: x, y, s, inclina, cabecaInc, bracoE [a1,a2], bracoD [a1,a2], sobr (-1 bravo/triste .. 1 surpreso), preocupa, sorriso (-1..1), abre, pisca (0 aberto..1 fechado), suor, cel (0/1), celRot, xicara
  function set(p) {
    g.setAttribute('transform', `translate(${p.x} ${p.y}) scale(${p.s}) rotate(${p.inclina || 0})`);
    cab.setAttribute('transform', `translate(0 ${p.cabY || 0}) rotate(${p.cabecaInc || 0} 0 -40)`);
    const hE = arm(bE, ...(p.bracoE || [8, 4])), hD = arm(bD, ...(p.bracoD || [8, 4]));
    cel.setAttribute('transform', `translate(${hD[0] + 6} ${hD[1] - 60}) rotate(${p.celRot || 0})`);
    cel.setAttribute('opacity', p.cel == null ? 1 : p.cel);
    xic.setAttribute('transform', `translate(${hE[0] + 4} ${hE[1] - 30})`); xic.setAttribute('opacity', p.xicara || 0);
    const pis = Math.max(0.08, 1 - (p.pisca || 0));
    olhos.forEach(e => e.setAttribute('ry', 12 * pis * (1 + 0.25 * Math.max(0, p.sobr || 0))));
    brilhos.forEach(e => e.setAttribute('opacity', pis > 0.5 ? 1 : 0));
    const sb = p.sobr || 0, pr = p.preocupa || 0;
    sobr.forEach((e, i) => { const s = i ? 1 : -1; e.setAttribute('transform', `translate(${s * 30} ${-138 - 12 * sb + 4 * pr}) rotate(${s * (-16 * pr + 8 * Math.min(0, sb))})`); });
    const sm = p.sorriso || 0, ab = p.abre || 0;
    boca.setAttribute('d', `M-28 -58 Q0 ${-58 + 26 * sm} 28 -58 Q0 ${-58 + 26 * sm + 34 * ab} -28 -58 Z`);
    boca.setAttribute('fill', ab > 0.05 ? '#5A1E1E' : 'none');
    const su = p.suor || 0, ts = p.t || 0;
    suor.forEach((e, k) => { const ph = ((ts * 0.9 + k * 0.5) % 1); e.setAttribute('opacity', su * (1 - ph)); e.setAttribute('transform', `translate(${k ? 66 : -70} ${-150 + ph * 60}) scale(${1 + 0.3 * k})`); });
  }
  return { g, set, telaCel, celLogo, celBolhas, selo, seloTxt, vapor };
}

// ---------------------------------------------------------------- cenários
function cenaLoja(pai) {
  const g = sv(pai, 'g');
  sv(g, 'rect', { x: 0, y: 470, width: 1080, height: 1450, fill: C.parede });
  [660, 860].forEach(y => sv(g, 'rect', { x: 60, y, width: 960, height: 14, rx: 7, fill: C.borda }));
  const caixas = [[90, 560, 90, 100], [200, 590, 70, 70], [290, 540, 60, 120], [700, 570, 110, 90], [830, 550, 70, 110], [920, 600, 70, 60],
    [100, 770, 120, 90], [240, 790, 60, 70], [680, 760, 80, 100], [780, 780, 100, 80], [900, 750, 80, 110]];
  caixas.forEach(([x, y, w, h], i) => sv(g, 'rect', { x, y, width: w, height: h, rx: 10, fill: i === 3 || i === 8 ? C.marca : i % 2 ? '#24305080' : C.movel, stroke: C.linha, 'stroke-width': 2 }));
  // placa
  const placa = sv(g, 'g');
  sv(placa, 'line', { x1: -120, y1: -60, x2: -120, y2: 0, stroke: C.borda, 'stroke-width': 5 });
  sv(placa, 'line', { x1: 120, y1: -60, x2: 120, y2: 0, stroke: C.borda, 'stroke-width': 5 });
  sv(placa, 'rect', { x: -210, y: 0, width: 420, height: 110, rx: 22, fill: C.movel, stroke: C.roxo, 'stroke-width': 4 });
  sv(placa, 'text', { x: 0, y: 70, 'text-anchor': 'middle', 'font-size': 46, 'font-weight': 700, fill: C.texto, 'letter-spacing': '-1' }, 'Loja do Marcos');
  return { g, placa };
}
function balcao(pai, y) {
  const g = sv(pai, 'g');
  sv(g, 'rect', { x: -20, y, width: 1120, height: 1920 - y, fill: C.movel });
  sv(g, 'rect', { x: -20, y: y - 20, width: 1120, height: 40, rx: 12, fill: C.borda });
  return g;
}

// ---------------------------------------------------------------- cena A: a loja (início e resultado)
const gLoja = sv(hist, 'g');
const loja = cenaLoja(gLoja);
const marcos = personagem(gLoja, { pele: C.pele, camisa: C.marca, corCabelo: C.cabelo, barba: true });
balcao(gLoja, 1190);
// notificações (cena das mensagens)
const NOTIFS = [['Oi?', 120, 600], ['Qual o valor?', 640, 560], ['Tem entrega?', 90, 760], ['Alô??', 760, 720], ['Ainda tem?', 650, 880], ['Responde!', 80, 930],
  ['Quanto custa?', 600, 1040], ['Oi, tudo bem?', 60, 1100], ['???', 860, 1000], ['Faz desconto?', 300, 470], ['Tá aí?', 820, 470], ['Moço??', 470, 1120]];
const gNot = sv(gLoja, 'g');
const notifs = NOTIFS.map(([txt, x, y]) => {
  const n = sv(gNot, 'g', { opacity: 0 });
  const w = 40 + txt.length * 21;
  sv(n, 'rect', { x: 0, y: 0, width: w, height: 76, rx: 24, fill: C.texto });
  sv(n, 'path', { d: 'M20 70 L10 96 L44 72 Z', fill: C.texto });
  sv(n, 'circle', { cx: w - 6, cy: 6, r: 14, fill: C.roxo });
  sv(n, 'text', { x: 22, y: 50, 'font-size': 34, 'font-weight': 600, fill: C.escuro }, txt);
  return { n, x, y, w };
});
// resultado: gráfico e clientes felizes
const gRes = sv(gLoja, 'g', { opacity: 0 });
const graf2 = sv(gRes, 'g', { transform: 'translate(590 520)' });
sv(graf2, 'rect', { x: 0, y: 0, width: 440, height: 470, rx: 28, fill: '#172036', stroke: C.linha, 'stroke-width': 3 });
sv(graf2, 'text', { x: 30, y: 56, 'font-size': 28, 'font-weight': 600, fill: C.apagado }, 'Vendas do mês');
const grafNum = sv(graf2, 'text', { x: 30, y: 124, 'font-size': 64, 'font-weight': 700, fill: C.texto, 'letter-spacing': '-2' }, 'R$ 0');
const BARRAS = [40, 60, 52, 90, 130, 190, 260];
const barras = BARRAS.map((h, i) => sv(graf2, 'rect', { x: 34 + i * 56, y: 440 - h, width: 38, height: h, rx: 8, fill: i === 6 ? C.roxo : C.borda }));
const seta = sv(graf2, 'path', { d: 'M40 400 L150 360 L230 330 L310 250 L400 150', fill: 'none', stroke: C.roxo, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 });
const setaPonta = sv(graf2, 'path', { d: 'M0 -22 L22 0 L0 22', fill: 'none', stroke: C.roxo, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
const FELIZES = [['Comprei!', 70, 560], ['Amei o atendimento!', 60, 1040], ['Chegou rapidinho!', 520, 1060]];
const felizes = FELIZES.map(([txt, x, y]) => {
  const n = sv(gRes, 'g', { opacity: 0 });
  const w = 40 + txt.length * 19;
  sv(n, 'rect', { x: 0, y: 0, width: w, height: 72, rx: 24, fill: C.roxo });
  sv(n, 'text', { x: 22, y: 48, 'font-size': 31, 'font-weight': 600, fill: '#fff' }, txt);
  return { n, x, y };
});

// ---------------------------------------------------------------- cena B: a Ana espera e vai embora
const gAna = sv(hist, 'g');
sv(gAna, 'rect', { x: 0, y: 470, width: 1080, height: 1450, fill: C.parede2 });
sv(gAna, 'rect', { x: 40, y: 1000, width: 560, height: 220, rx: 60, fill: C.movel });           // sofá
const relogio = sv(gAna, 'g', { transform: 'translate(820 700)' });
sv(relogio, 'circle', { r: 130, fill: '#172036', stroke: C.borda, 'stroke-width': 8 });
for (let i = 0; i < 12; i++) sv(relogio, 'line', { x1: 0, y1: -108, x2: 0, y2: i % 3 ? -96 : -88, stroke: C.apagado, 'stroke-width': i % 3 ? 4 : 7, transform: `rotate(${i * 30})`, 'stroke-linecap': 'round' });
const ponteiroH = sv(relogio, 'line', { x1: 0, y1: 10, x2: 0, y2: -58, stroke: C.texto, 'stroke-width': 10, 'stroke-linecap': 'round' });
const ponteiroM = sv(relogio, 'line', { x1: 0, y1: 14, x2: 0, y2: -92, stroke: C.roxo, 'stroke-width': 7, 'stroke-linecap': 'round' });
sv(relogio, 'circle', { r: 10, fill: C.texto });
const horaTxt = sv(gAna, 'text', { x: 820, y: 900, 'text-anchor': 'middle', 'font-size': 44, 'font-weight': 700, fill: C.texto }, '14:00');
// porta da concorrência
const porta = sv(gAna, 'g', { opacity: 0 });
sv(porta, 'rect', { x: 0, y: 0, width: 250, height: 470, rx: 16, fill: C.movel, stroke: C.borda, 'stroke-width': 6 });
sv(porta, 'circle', { cx: 210, cy: 250, r: 12, fill: C.apagado });
sv(porta, 'rect', { x: -10, y: -90, width: 270, height: 74, rx: 16, fill: C.borda });
sv(porta, 'text', { x: 125, y: -40, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 700, fill: C.texto }, 'Concorrente');
const ana = personagem(gAna, { pele: C.pele2, camisa: '#3B4A6B', corCabelo: C.cabelo2, cabeloLongo: true, brinco: true, gola: 'rgba(255,255,255,0.12)' });
sv(gAna, 'rect', { x: -20, y: 1250, width: 1120, height: 700, fill: C.parede2 });
const gAnaB = sv(gAna, 'g');
const anaBolhas = [['Qual o preço?', 470, 610], ['Oi??', 470, 720]].map(([txt, x, y]) => {
  const n = sv(gAnaB, 'g', { opacity: 0 });
  const w = 44 + txt.length * 22;
  sv(n, 'rect', { x: 0, y: 0, width: w, height: 80, rx: 26, fill: C.texto });
  sv(n, 'path', { d: 'M18 74 L4 100 L42 76 Z', fill: C.texto });
  sv(n, 'text', { x: 24, y: 53, 'font-size': 36, 'font-weight': 600, fill: C.escuro }, txt);
  return { n, x, y };
});
const visto = sv(gAnaB, 'text', { x: 480, y: 850, 'font-size': 28, 'font-weight': 600, fill: C.apagado, opacity: 0 }, 'sem resposta');

// ---------------------------------------------------------------- cena C: a noite (e o celular que acende)
const gNoite = sv(hist, 'g');
sv(gNoite, 'rect', { x: 0, y: 470, width: 1080, height: 1450, fill: '#0B1020' });
const janela = sv(gNoite, 'g', { transform: 'translate(90 560)' });
sv(janela, 'rect', { x: 0, y: 0, width: 300, height: 340, rx: 18, fill: '#070A14', stroke: C.borda, 'stroke-width': 8 });
sv(janela, 'line', { x1: 150, y1: 0, x2: 150, y2: 340, stroke: C.borda, 'stroke-width': 6 });
sv(janela, 'circle', { cx: 210, cy: 90, r: 40, fill: C.claro });
sv(janela, 'circle', { cx: 228, cy: 78, r: 36, fill: '#070A14' });
[[50, 60], [90, 150], [40, 240], [240, 230], [200, 300]].forEach(([x, y]) => sv(janela, 'circle', { cx: x, cy: y, r: 4, fill: C.claro }));
const marcos2 = personagem(gNoite, { pele: C.pele, camisa: C.marca, corCabelo: C.cabelo, barba: true });
balcao(gNoite, 1190);
const papeis = [[120, 1110, -12], [300, 1120, 8], [700, 1105, -6], [860, 1118, 14]].map(([x, y, r]) => sv(gNoite, 'rect', { x: -60, y: -12, width: 120, height: 24, rx: 4, fill: C.claro, opacity: 0.5, transform: `translate(${x} ${y}) rotate(${r})` }));

// ---------------------------------------------------------------- transições
const corteLinha = sv(hist, 'rect', { x: 0, y: 470, width: 6, height: 1450, fill: C.texto, opacity: 0 });
function cortina(g, t, t0) {   // revela g da direita para a esquerda
  const p = seg(t, t0, 0.65, 'power3.inOut'), xx = 1080 * (1 - p);
  g.style.clipPath = p >= 1 ? 'none' : `inset(0 0 0 ${xx}px)`;
  return { p, xx };
}

// ---------------------------------------------------------------- o quadro
function historia(t) {
  const V = CUE;
  // ---- loja: começo (0–10.3) e resultado (37–42)
  const lojaOn = t < 10.75 || (t > V.resultado - 0.5 && t < V.fimCta + 0.5);
  gLoja.style.display = lojaOn ? 'block' : 'none';
  if (lojaOn) {
    const res = t > 30;
    const entra = res ? cortina(gLoja, t, V.resultado - 0.45) : { p: 1 };
    const sai = seg(t, V.fimCta - 0.35, 0.55, 'power3.in');
    const zoom = res ? 1.02 + 0.04 * seg(t, V.resultado, 5, 'sine.inOut') : 1 + 0.05 * seg(t, 0, 10, 'sine.inOut');
    gLoja.setAttribute('transform', `translate(540 1100) scale(${zoom}) translate(-540 -1100) translate(0 ${-sai * 600})`);
    gLoja.style.opacity = 1 - seg(t, V.fimCta - 0.1, 0.35, 'power2.in');
    if (!res) gLoja.style.clipPath = 'none';
    // placa cai balançando
    const pc = seg(t, V.lojinha - 0.15, 0.7, 'power3.out');
    const bal = res ? 0 : 7 * Math.exp(-Math.max(0, t - V.lojinha - 0.4) * 2.5) * Math.sin(Math.max(0, t - V.lojinha - 0.4) * 9);
    loja.placa.setAttribute('transform', `translate(${res ? 300 : 760} ${mix(320, 500, res ? 1 : pc)}) rotate(${bal})`);
    loja.placa.setAttribute('opacity', res ? 1 : (t < V.lojinha - 0.15 ? 0 : 1));
    // Marcos
    const respira = Math.sin(t * 2.2);
    const pisca = [1.3, 4.6, 7.2, 38.2, 40.0].reduce((m, b) => Math.max(m, 1 - Math.min(1, Math.abs(t - b) / 0.08)), 0);
    if (!res) {
      const tchau = seg(t, V.marcos - 0.2, 0.4, 'power2.out') * (1 - seg(t, 2.3, 0.4, 'power2.inOut'));
      const ergue = seg(t, V.whats - 0.25, 0.5, 'power3.out');
      const caos = seg(t, V.mensagens - 0.2, 0.6, 'power2.out');
      const digita = t > V.responde1 - 0.1 ? Math.sin(t * 38) * 3 : 0;
      const nervo = seg(t, V.chegam, 0.4, 'power2.out');
      marcos.set({ t, x: 430 - 10 * caos, y: 905 + respira * 3, s: 1.28, inclina: 2 * caos * Math.sin(t * 6),
        cabecaInc: mix(4 * Math.sin(t * 1.4), -6, caos) + 6 * tchau * Math.sin(t * 10),
        bracoE: [mix(10, 150, tchau) + 18 * tchau * Math.sin(t * 12), mix(6, 30, tchau)],
        bracoD: [mix(10, 38, Math.max(ergue, caos)), mix(4, 118, Math.max(ergue, caos)) + digita],
        sobr: mix(0.3, -0.1, caos) + 0.6 * nervo, preocupa: mix(0, 0.9, caos), sorriso: mix(0.8, -0.5, caos), abre: mix(0.25 * tchau, 0.5, nervo),
        pisca, suor: caos, cel: 1, celRot: -10 + digita });
      const n = t < V.mensagens ? 0 : Math.min(99, Math.floor(1 + (t - V.mensagens) * 6 + (t > V.chegam ? 20 : 0)));
      marcos.selo.setAttribute('opacity', seg(t, V.whats + 0.3, 0.3, 'power2.out'));
      marcos.seloTxt.textContent = t < V.mensagens ? '1' : String(n);
      marcos.celBolhas.setAttribute('opacity', 1); marcos.celLogo.setAttribute('opacity', 0);
      marcos.set; // (posição final já aplicada)
      // notificações: algumas em "mensagens", dez de uma vez em "chegam dez"
      notifs.forEach((o, i) => {
        const t0 = i < 3 ? V.mensagens + i * 0.35 : i < 5 ? V.responde1 - 0.2 + (i - 3) * 0.3 : V.chegam + (i - 5) * 0.06;
        const a = seg(t, t0, 0.45, 'back.out(2)');
        const osc = Math.sin(t * 5 + i) * 4;
        o.n.setAttribute('opacity', t < t0 ? 0 : Math.min(1, (t - t0) / 0.12));
        o.n.setAttribute('transform', `translate(${o.x} ${o.y + osc + (1 - a) * 40}) scale(${0.6 + 0.4 * a})`);
      });
      gNot.style.display = 'block'; gRes.setAttribute('opacity', 0);
    } else {
      gNot.style.display = 'none';
      const r0 = V.resultado;
      const relax = seg(t, r0 - 0.2, 0.8, 'power2.out');
      const resp = seg(t, V.respirar - 0.3, 1.0, 'sine.inOut') * (1 - seg(t, V.respirar + 0.8, 0.8, 'sine.inOut'));
      const vibra = seg(t, V.dispararam - 0.1, 0.4, 'power3.out');
      marcos.set({ t, x: 330, y: 920 - 14 * resp + respira * 3, s: 1.22, cabecaInc: -3 + 4 * Math.sin(t * 1.3) - 8 * resp,
        bracoE: [mix(10, 34, relax), mix(4, 118, relax)], bracoD: [mix(10, 150 * vibra, vibra) + 8 * vibra * Math.sin(t * 9), mix(4, 20, vibra)],
        sobr: 0.2 + 0.6 * vibra, preocupa: 0, sorriso: 0.9, abre: 0.15 * resp + 0.5 * vibra, pisca: Math.max(pisca, 0.85 * resp), suor: 0, cel: 0, xicara: relax });
      marcos.vapor.forEach((v, k) => { const ph = (t * 0.7 + k * 0.5) % 1; v.setAttribute('opacity', 0.7 * Math.sin(Math.PI * ph)); v.setAttribute('transform', `translate(0 ${-ph * 26})`); });
      gRes.setAttribute('opacity', 1);
      const ga = seg(t, V.vendas - 0.4, 0.6, 'power3.out');
      graf2.setAttribute('transform', `translate(${590 + (1 - ga) * 560} 520)`);
      const sobeG = seg(t, V.dispararam - 0.05, 1.3, 'power3.out');
      barras.forEach((b, i) => { const h = BARRAS[i] * (0.25 + 0.75 * seg(t, V.dispararam - 0.05 + i * 0.07, 0.6, 'power3.out')); b.setAttribute('y', 440 - h); b.setAttribute('height', h); });
      seta.style.strokeDashoffset = 1 - sobeG;
      const L = seta.getTotalLength(), pt = seta.getPointAtLength(L * sobeG), pt0 = seta.getPointAtLength(Math.max(0, L * sobeG - 4));
      setaPonta.setAttribute('opacity', sobeG > 0.02 ? 1 : 0);
      setaPonta.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${Math.atan2(pt.y - pt0.y, pt.x - pt0.x) / deg})`);
      grafNum.textContent = brl(48250 * sobeG);
      felizes.forEach((o, i) => {
        const t0 = V.respirar - 0.6 + i * 0.55, a = seg(t, t0, 0.45, 'back.out(1.8)');
        o.n.setAttribute('opacity', t < t0 ? 0 : 1);
        o.n.setAttribute('transform', `translate(${o.x} ${o.y + (1 - a) * 40 + Math.sin(t * 3 + i) * 4}) scale(${0.7 + 0.3 * a})`);
      });
    }
  }

  // ---- Ana
  const anaOn = t > 10.0 && t < 18.75;
  gAna.style.display = anaOn ? 'block' : 'none';
  if (anaOn) {
    const ent = cortina(gAna, t, 10.05);
    corteLinha.setAttribute('opacity', ent.p > 0 && ent.p < 1 ? 1 : 0); corteLinha.setAttribute('x', ent.xx - 3);
    gAna.setAttribute('transform', `translate(540 1000) scale(${1 + 0.04 * seg(t, 10, 8, 'sine.inOut')}) translate(-540 -1000)`);
    // relógio: 14:00, gira até 16:00 em "às quatro"
    const gira = seg(t, V.as4 - 0.35, 1.1, 'power3.inOut');
    const min = 120 * gira;   // minutos depois das 14:00
    ponteiroM.setAttribute('transform', `rotate(${min * 6})`); ponteiroH.setAttribute('transform', `rotate(${60 + min * 0.5})`);
    horaTxt.textContent = (14 + Math.floor(min / 60)) + ':' + String(Math.floor(min % 60)).padStart(2, '0');
    // Ana: pergunta, espera, desiste e vai para a concorrência
    const anda = seg(t, V.comprado - 0.15, 1.3, 'power2.in');
    const espera = seg(t, V.ninguem - 0.2, 0.6, 'power2.out');
    const brava = seg(t, V.as4 + 0.3, 0.5, 'power2.out');
    const pis = [11.0, 14.2, 16.0].reduce((m, b) => Math.max(m, 1 - Math.min(1, Math.abs(t - b) / 0.08)), 0);
    const pergunta = seg(t, V.ana - 0.1, 0.5, 'power2.out');
    ana.set({ t, x: 330 + anda * 760, y: 905 + Math.sin(t * 2) * 3 - Math.abs(Math.sin(t * 9)) * 16 * anda, s: 1.25, inclina: 4 * anda,
      cabecaInc: mix(mix(-4, 8, pergunta), -8, espera) + 3 * Math.sin(t * 1.5),
      bracoE: [mix(10, 30, espera) + 6 * espera * Math.sin(t * 7), mix(4, 80, espera)],
      bracoD: [mix(10, 40, pergunta) * (1 - anda), mix(4, 120, pergunta) * (1 - anda)],
      sobr: mix(0.3, -0.6, brava), preocupa: mix(0, 0.6, espera) * (1 - brava), sorriso: mix(0.6, -0.6, Math.max(espera, brava)), abre: 0.2 * pergunta * (1 - espera),
      pisca: pis, suor: 0, cel: 1 - anda, celRot: -6 });
    ana.celBolhas.setAttribute('opacity', 1); ana.selo.setAttribute('opacity', 0);
    porta.setAttribute('opacity', seg(t, V.comprado - 0.6, 0.4, 'power2.out'));
    const rs = seg(t, V.comprado - 0.7, 0.45, 'power3.in');
    relogio.setAttribute('transform', `translate(820 ${700 - rs * 900})`); horaTxt.setAttribute('transform', `translate(0 ${-rs * 900})`);
    porta.setAttribute('transform', `translate(${mix(1120, 790, seg(t, V.comprado - 0.6, 0.7, 'power3.out'))} 780)`);
    const qb = [V.preco - 0.35, V.ninguem + 0.5];
    anaBolhas.forEach((o, i) => {
      const a = seg(t, qb[i], 0.45, 'back.out(2)'), s = seg(t, V.comprado - 0.3, 0.3, 'power2.in');
      o.n.setAttribute('opacity', t < qb[i] ? 0 : 1 - s);
      o.n.setAttribute('transform', `translate(${o.x} ${o.y + (1 - a) * 40}) scale(${0.6 + 0.4 * a})`);
    });
    visto.setAttribute('opacity', seg(t, V.ninguem, 0.4, 'power2.out') * (1 - seg(t, V.comprado - 0.3, 0.3, 'power2.in')));
  }

  // ---- noite
  const noiteOn = t > 18.0 && t < V.agora;
  gNoite.style.display = noiteOn ? 'block' : 'none';
  if (noiteOn) {
    const ent = cortina(gNoite, t, 18.05);
    if (t < 19) { corteLinha.setAttribute('opacity', ent.p > 0 && ent.p < 1 ? 1 : 0); corteLinha.setAttribute('x', ent.xx - 3); }
    const sai = seg(t, V.zeltrio1 - 0.35, 0.5, 'power3.in');
    gNoite.setAttribute('transform', `translate(0 ${-sai * 700})`);
    gNoite.style.opacity = 1 - seg(t, V.zeltrio1 - 0.2, 0.3, 'power2.in');
    const acorda = seg(t, V.ate1 - 0.2, 0.5, 'power3.out');
    const pisca = Math.max(0.55 * (1 - acorda), [20.4, 22.9].reduce((m, b) => Math.max(m, 1 - Math.min(1, Math.abs(t - b) / 0.08)), 0));
    const buzz = t > V.ate1 - 0.4 && t < V.ate1 + 0.3 ? Math.sin(t * 70) * 6 : 0;
    marcos2.set({ t, x: 560, y: mix(985, 915, acorda) + Math.sin(t * 1.6) * 4, s: 1.28, inclina: mix(-4, 0, acorda),
      cabecaInc: mix(14 + 3 * Math.sin(t * 1.2), -4, acorda), cabY: mix(26, 0, acorda),
      bracoE: [mix(52, 12, acorda), mix(80, 6, acorda)], bracoD: [mix(20, 40, acorda), mix(60, 120, acorda) + buzz],
      sobr: mix(-0.5, 1, acorda), preocupa: mix(0.7, 0, acorda), sorriso: mix(-0.7, 0.85, acorda), abre: 0.5 * acorda,
      pisca, suor: 0, cel: 1, celRot: buzz });
    marcos2.selo.setAttribute('opacity', 0);
    marcos2.celBolhas.setAttribute('opacity', 1 - acorda); marcos2.celLogo.setAttribute('opacity', acorda);
    marcos2.telaCel.setAttribute('fill', acorda > 0.5 ? '#2A2470' : '#172036');
    papeis.forEach((p, k) => p.setAttribute('opacity', 0.5));
  }
  if (!(t > 10 && t < 10.8) && !(t > 18 && t < 18.8)) corteLinha.setAttribute('opacity', 0);
}

window.HIST_OK = true;
tudo(0);
window.addEventListener('load', () => tudo(tl.time()));
document.fonts.ready.then(() => tudo(tl.time()));
