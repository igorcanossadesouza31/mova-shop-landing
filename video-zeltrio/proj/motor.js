// Zeltrio CRM + Atendia: anúncio 9:16 de 30 s no estilo interface-escura-3d.
// Um relógio só: render(t) posiciona tudo a partir do tempo. Sem Math.random, Date.now ou timers.

const DUR = 30;
const W = 1240, H = 1500;
const CX0 = 150, CX1 = 1200;            // área de conteúdo do app

// ---------------------------------------------------------------- utilidades
const ease = (() => { const c = {}; return n => c[n] || (c[n] = gsap.parseEase(n)); })();
const seg = (t, ini, dur, curva) => ease(curva || 'expo.out')(Math.min(1, Math.max(0, (t - ini) / dur)));
const mix = (a, b, p) => a + (b - a) * p;
const px = v => v + 'px';
const el = (pai, cls, css, html) => { const d = document.createElement('div'); if (cls) d.className = cls; Object.assign(d.style, css || {}); if (html != null) d.innerHTML = html; pai.appendChild(d); return d; };
const VISTO = (tam, esp, cor) => `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24"><path class="ck" d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`;
const sobe = (e, a, dist) => { e.style.transform = `translateY(${(1 - a) * dist}px)`; };

// ---------------------------------------------------------------- tempos (s)
const T = {
  inbox: 0.1, wipe1: 4.15, chat: 4.75, clique: 6.5, wipe2: 11.35, funil: 11.95,
  pega: 15.75, solta: 16.85, aviso1: 9.5, aviso2: 17.3, juntos: 20.2, wipe3: 24.0, fim: 24.9, clique2: 27.9,
};

// ---------------------------------------------------------------- moldura do app
const app = document.getElementById('app'), flutua = document.getElementById('flutua');
el(app, 'hl', { left: 0, top: px(64), width: px(W) });
[28, 52, 76].forEach(x => el(app, 'bola', { left: px(x - 7), top: px(25), width: px(14), height: px(14), background: 'var(--linha)' }));
el(app, 'barra', { left: px(470), top: px(18), width: px(300), height: px(28), background: 'rgba(232,236,246,0.04)', border: '1px solid var(--linha)' });
el(app, 'vl', { left: px(110), top: px(64), height: px(H - 64) });
// trilho de ícones; o primeiro é o logo da Zeltrio
el(app, '', { position: 'absolute', left: px(31), top: px(94), width: px(48), height: px(48) },
  '<svg width="48" height="48" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#5B4BF5"/><path d="M9 9.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8.2L10 25v-3.5H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" fill="#fff"/><path d="M12.2 13.2h7.6l-7.6 5.6h7.6" fill="none" stroke="#5B4BF5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const destaque = el(app, '', { position: 'absolute', left: px(22), width: px(66), height: px(66), borderRadius: '16px', background: 'rgba(129,118,255,0.16)' });
const ICON_Y = i => 190 + i * 90;
for (let i = 0; i < 6; i++) el(app, 'barra', { left: px(41), top: px(ICON_Y(i) + 19), width: px(28), height: px(28), borderRadius: '8px', background: 'var(--esq2)' });

// ---------------------------------------------------------------- tela 1: caixa de conversas
const gInbox = el(app, 'g');
const tIn = el(el(gInbox, 'mascara', { left: px(CX0), top: px(96), width: px(600), height: px(72) }), 'titulo', {}, 'Conversas');
const busca = el(gInbox, 'barra', { left: px(CX0), top: px(196), width: px(CX1 - CX0), height: px(60), background: 'rgba(232,236,246,0.04)', border: '1px solid var(--linha)' });
const IN_N = 8, IN_Y = 290, IN_H = 138;
const NOME_W = [300, 380, 260, 340, 290, 410, 320, 270], PREV_W = [520, 440, 600, 380, 560, 470, 400, 540];
const SELO_A = [1, 3, 2, 1, 4, 2, 1, 3], SELO_B = [4, 9, 6, 3, 11, 7, 5, 8];
const linhasIn = [];
for (let i = 0; i < IN_N; i++) {
  const l = el(gInbox, '', { position: 'absolute', left: px(CX0), top: px(IN_Y + i * IN_H), width: px(CX1 - CX0), height: px(IN_H), overflow: 'hidden' });
  const fio = el(l, 'hl', { left: px(100), top: px(IN_H - 1), width: px(CX1 - CX0 - 100), transformOrigin: '0 50%' });
  const av = el(l, 'bola', { left: 0, top: px(30), width: px(76), height: px(76), background: 'var(--painel3)' });
  const n1 = el(l, 'barra', { left: px(104), top: px(40), width: px(NOME_W[i]), height: px(20), background: 'var(--esq)' });
  const n2 = el(l, 'barra', { left: px(104), top: px(78), width: px(PREV_W[i]), height: px(14), background: 'var(--esq2)' });
  const hora = el(l, 'barra', { left: px(930), top: px(40), width: px(90), height: px(14), background: 'var(--esq2)' });
  const selo = el(l, 'selo', { left: px(968), top: px(70) });
  linhasIn.push({ partes: [av, n1, n2, hora], fio, selo });
}

// ---------------------------------------------------------------- tela 2: a conversa no Atendia
const gChat = el(app, 'g');
const chHead = [];
chHead.push(el(gChat, 'bola', { left: px(CX0), top: px(94), width: px(76), height: px(76), background: 'var(--painel3)' }));
chHead.push(el(gChat, 'barra', { left: px(CX0 + 100), top: px(106), width: px(280), height: px(22), background: 'var(--esq)' }));
chHead.push(el(gChat, 'barra', { left: px(CX0 + 100), top: px(144), width: px(160), height: px(14), background: 'var(--esq2)' }));
const bLigar = el(gChat, 'botao', { left: px(CX1 - 270), top: px(98), width: px(270), height: px(72) });
const bLigarRot = el(bLigar, 'botaoRotulo', { fontSize: '28px', lineHeight: '72px' }, 'Ligar IA');
const bLigarVisto = el(bLigar, 'botaoVisto', {}, VISTO(38, 3, '#fff'));
const bLigarCk = bLigarVisto.querySelector('.ck');
chHead.push(bLigar);
const chFundo = el(gChat, '', { position: 'absolute', left: px(111), top: px(204), width: px(W - 111), height: px(H - 204), background: 'var(--fundo)', opacity: 0.55 });
el(gChat, 'hl', { left: px(111), top: px(204), width: px(W - 111) });
// bolhas: [lado, y, largura, barras, início]
const BOLHAS = [
  ['c', 250, 520, [380, 300], 5.05], ['c', 404, 400, [260], 5.35],
  ['ia', 540, 600, [470, 520, 300], 7.35], ['ia', 760, 470, [360, 250], 7.85],
  ['c', 930, 380, [250], 9.55], ['ia', 1056, 560, [430, 330], 10.15],
];
const bolhas = BOLHAS.map(([lado, y, w, barras, t0]) => {
  const h = 40 + barras.length * 36;
  const x = lado === 'c' ? CX0 : CX1 - w;
  const m = el(gChat, 'mascara', { left: px(x), top: px(y), width: px(w), height: px(h + 10) });
  const b = el(m, 'bolha', { left: 0, top: 0, width: px(w), height: px(h), background: lado === 'c' ? 'var(--painel3)' : 'var(--roxo)' });
  barras.forEach((bw, k) => el(b, 'barra', { left: px(30), top: px(28 + k * 36), width: px(bw), height: px(14), background: lado === 'c' ? 'var(--esq)' : 'rgba(255,255,255,0.62)' }));
  return { b, h, t0 };
});
// "digitando": três pontos antes da primeira resposta da IA
const digM = el(gChat, 'mascara', { left: px(CX1 - 150), top: px(540), width: px(150), height: px(80) });
const dig = el(digM, 'bolha', { left: 0, top: 0, width: px(150), height: px(70), background: 'var(--painel3)' });
const pontosDig = [0, 1, 2].map(k => el(dig, 'bola', { left: px(38 + k * 28), top: px(29), width: px(14), height: px(14), background: 'var(--apagado)' }));
const entrada = el(gChat, 'barra', { left: px(CX0), top: px(1380), width: px(CX1 - CX0), height: px(72), background: 'var(--painel2)', border: '1px solid var(--linha)' });

// ---------------------------------------------------------------- tela 3: o funil do Zeltrio CRM
const gFunil = el(app, 'g');
const tFu = el(el(gFunil, 'mascara', { left: px(CX0), top: px(96), width: px(600), height: px(72) }), 'titulo', {}, 'Funil');
const fuPilula = el(gFunil, 'barra', { left: px(CX1 - 200), top: px(114), width: px(200), height: px(40), background: 'var(--esq2)' });
const COL_X = [CX0, CX0 + 357, CX0 + 714], COL_ROT = ['Novo', 'Proposta', 'Fechado'];
const colunas = COL_X.map((x, c) => {
  const co = el(gFunil, 'coluna', { left: px(x) });
  const rot = el(el(co, 'mascara', { left: 0, top: 0, width: px(336), height: px(80) }), 'colRot', {}, COL_ROT[c]);
  const num = el(co, 'colNum', { right: px(22) });
  return { co, rot, num };
});
const CARD_Y = k => 310 + k * 176;
const NOME_C = [180, 150, 200, 170, 140, 190, 160, 175, 185];
function novoCard(pai, i, fechado) {
  const c = el(pai, 'card');
  el(c, 'bola', { left: px(22), top: px(22), width: px(48), height: px(48), background: 'var(--esq2)' });
  el(c, 'barra', { left: px(86), top: px(30), width: px(NOME_C[i % 9]), height: px(16), background: 'var(--esq)' });
  el(c, 'barra', { left: px(86), top: px(58), width: px(NOME_C[(i + 4) % 9] - 60), height: px(11), background: 'var(--esq2)' });
  el(c, 'barra', { left: px(22), top: px(104), width: px(110), height: px(28), background: 'var(--painel2)' });
  const faixa = el(c, 'faixa'); faixa.style.opacity = fechado ? 1 : 0;
  const v = el(c, '', { position: 'absolute', right: px(20), top: px(98), width: px(40), height: px(40), borderRadius: '50%', background: 'var(--roxo)', display: 'flex', alignItems: 'center', justifyContent: 'center' }, VISTO(24, 3.2, '#fff'));
  v.style.opacity = fechado ? 1 : 0; v.querySelector('.ck').style.strokeDashoffset = fechado ? 0 : 1;
  return { c, faixa, v, ck: v.querySelector('.ck') };
}
// cards fixos: [coluna, posição]
const FIXOS = [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2], [2, 0], [2, 1]];
const cards = FIXOS.map(([col, k], i) => ({ col, k, ...novoCard(gFunil, i, col === 2) }));
const arrastado = { col: 1, k: 0, ...novoCard(gFunil, 7, false) };
const cardNovo = novoCard(gFunil, 8, false);   // chega da conversa, na cena 4

// ---------------------------------------------------------------- camada flutuante (acima do plano do app)
function novoAviso(x, y) {
  const a = el(flutua, 'aviso', { left: px(x), top: px(y) });
  const bola = el(a, 'avisoBola', {}, VISTO(36, 3.2, '#fff'));
  el(a, 'barra', { left: px(126), top: px(46), width: px(330), height: px(20), background: 'var(--esq)' });
  el(a, 'barra', { left: px(126), top: px(82), width: px(210), height: px(13), background: 'var(--esq2)' });
  return { a, ck: bola.querySelector('.ck') };
}
const aviso1 = novoAviso(330, 880), aviso2 = novoAviso(360, 980);
// balão da conversa que vira lead
const balao = el(flutua, 'aviso', { left: px(330), top: px(800), width: px(520), height: px(210) });
el(balao, 'bola', { left: px(28), top: px(28), width: px(56), height: px(56), background: 'var(--painel3)' });
el(balao, 'barra', { left: px(102), top: px(36), width: px(200), height: px(18), background: 'var(--esq)' });
el(balao, 'barra', { left: px(102), top: px(66), width: px(130), height: px(12), background: 'var(--esq2)' });
const balaoB = el(balao, 'bolha', { left: px(28), top: px(110), width: px(380), height: px(70), background: 'var(--roxo)' });
el(balaoB, 'barra', { left: px(26), top: px(28), width: px(290), height: px(14), background: 'rgba(255,255,255,0.62)' });

// bordas de limpeza
const limpezas = [0, 1, 2].map(() => { const l = el(app, 'limpeza'); Object.assign(l.style, { left: 0, top: px(80), height: px(H - 100) }); return l; });

// ---------------------------------------------------------------- manchetes (px da tela)
const manchete = document.getElementById('manchete');
// [linhas, entra, sai, tamanho]
const MANCHETES = [
  [['Cliente sem', 'resposta?'], 0.75, 3.85, 132],
  [['Responde', 'na hora.'], 5.0, 8.6, 132],
  [['Dia e', 'noite.'], 9.05, 11.1, 132],
  [['Vendas', 'organizadas.'], 12.55, 19.2, 132],
  [['Atendimento +', 'vendas, juntos.'], 20.85, 23.85, 118],
];
const mGrupos = MANCHETES.map(([linhas, t0, t1, tam]) => {
  const lh = Math.round(tam * 1.12);
  const ps = linhas.map((txt, i) => {
    const m = el(manchete, 'mmask', { top: px(i * (lh - 6)), height: px(lh + 14) });
    return el(m, 'mpal', { fontSize: px(tam), lineHeight: px(lh) }, txt);
  });
  return { ps, t0, t1, lh };
});

// ---------------------------------------------------------------- tela final (px da tela)
const fim = document.getElementById('fim');
const fLogoM = el(fim, 'mascara', { left: px(72), top: px(560), width: px(170), height: px(170) });
const fLogo = el(fLogoM, '', { position: 'absolute', left: 0, top: 0, width: px(156), height: px(156) },
  '<svg width="156" height="156" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#5B4BF5"/><path d="M9 9.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8.2L10 25v-3.5H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" fill="#fff"/><path d="M12.2 13.2h7.6l-7.6 5.6h7.6" fill="none" stroke="#5B4BF5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const fNomeM = el(fim, 'mascara', { left: px(60), top: px(760), width: px(1000), height: px(250) });
const fNome = el(fNomeM, 'mpal', { left: px(8), fontSize: '208px', lineHeight: '240px', fontWeight: 700, letterSpacing: '-0.045em' }, 'Zeltrio');
const fSubM = el(fim, 'mascara', { left: px(72), top: px(1010), width: px(1000), height: px(110) });
const fSub = el(fSubM, 'mpal', { fontSize: '84px', lineHeight: '104px', fontWeight: 600, letterSpacing: '-0.03em', color: 'var(--apagado)' }, 'CRM + Atendia');
const fBotM = el(fim, 'mascara', { left: px(72), top: px(1220), width: px(520), height: px(160) });
const fBot = el(fBotM, 'botao', { left: 0, top: 0, width: px(480), height: px(136), borderRadius: '28px' });
el(fBot, 'botaoRotulo', { fontSize: '50px', lineHeight: '136px' }, 'Saiba mais');
const fFio = el(fim, 'hl', { left: px(72), top: px(1430), width: px(936), transformOrigin: '0 50%' });

const cursor = document.getElementById('cursor'), anel = document.getElementById('anel'), pontos = document.getElementById('pontos');
const fioPath = document.getElementById('fioPath'), fioPonta = document.getElementById('fioPonta');

// ---------------------------------------------------------------- câmera: [centro x, centro y, escala, rotX, rotY, rotZ]
const CAM = {
  A: [610, 1330, 0.84, 30, 0, -8],     // inclinada e aberta
  B: [560, 1270, 0.90, 4, 0, 0],       // caixa de conversas, plana
  C: [556, 1250, 0.93, 3, 0, 0],       // conversa, perto do botão
  D: [640, 1300, 0.86, 16, -13, 3],    // virada: dia e noite
  E: [560, 1270, 0.88, 4, 0, 0],       // funil, plano
  F: [556, 1240, 0.90, 2, 0, 0],       // funil, perto do arraste
  G: [640, 1220, 0.84, 18, 14, -3],    // recua e vira: juntos
  X: [660, 3200, 0.78, 34, 15, -6],    // sai por baixo
};
const mixC = (a, b, p) => a.map((v, i) => mix(v, b[i], p));
function camera(t) {
  let c = CAM.A;
  c = mixC(c, CAM.B, seg(t, 0.55, 1.2, 'power3.inOut'));
  c = mixC(c, CAM.C, seg(t, 4.3, 1.2, 'power3.inOut'));
  c = mixC(c, CAM.D, seg(t, 8.55, 1.2, 'power3.inOut'));
  c = mixC(c, CAM.E, seg(t, 11.3, 1.2, 'power3.inOut'));
  c = mixC(c, CAM.F, seg(t, 13.6, 1.2, 'power3.inOut'));
  c = mixC(c, CAM.G, seg(t, 20.1, 1.2, 'power3.inOut'));
  c = mixC(c, CAM.X, seg(t, 24.3, 1.0, 'power3.in'));
  const w = 2 * Math.PI * t / 10;                                  // deriva lenta, nunca parada
  return { c, dx: 9 * Math.sin(w), dy: 7 * Math.sin(w + Math.PI / 2), drz: 0.3 * Math.sin(w + Math.PI) };
}

// limpeza: devolve a borda (px a partir de CX0) e liga a linha branca
function limpa(t, t0, i) {
  const d = 0.75, b = seg(t, t0, d, 'power3.inOut') * (W - CX0 + 40) - 20;
  const on = t > t0 + 0.02 && t < t0 + d;
  limpezas[i].style.opacity = on ? Math.min(1, seg(t, t0, 0.12, 'power2.out')) * (1 - seg(t, t0 + d - 0.14, 0.14, 'power2.in')) : 0;
  limpezas[i].style.transform = `translateX(${CX0 + b}px)`;
  return { b, antes: t < t0, depois: t >= t0 + d };
}
const corta = (g, lp) => { g.style.display = lp.depois ? 'none' : 'block'; g.style.clipPath = lp.antes ? 'none' : `inset(0 0 0 ${Math.max(0, CX0 + lp.b)}px)`; };

// ---------------------------------------------------------------- o quadro
function render(t) {
  const { c, dx, dy, drz } = camera(t);
  const [cx, cy, sc, rx, ry, rz] = c;
  const camT = `translate(${cx + dx - W / 2}px, ${cy + dy - H / 2}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz + drz}deg) scale(${sc})`;
  app.style.transform = camT; flutua.style.transform = camT;
  pontos.style.transform = `translate(${(cx + dx - 600) * 0.3}px, ${(cy + dy - 1300) * 0.3}px) scale(${0.92 + sc * 0.1})`;

  // destaque do trilho: conversas (1), atendia (2), funil (3)
  const hp1 = seg(t, T.wipe1 + 0.2, 0.5, 'power3.inOut'), hp2 = seg(t, T.wipe2 + 0.2, 0.5, 'power3.inOut');
  destaque.style.top = px(ICON_Y(0) + 0 + hp1 * 90 + hp2 * 90 - 0);

  // ---- tela 1
  const lp1 = limpa(t, T.wipe1, 0);
  corta(gInbox, lp1);
  sobe(tIn, seg(t, T.inbox, 0.6), 72);
  busca.style.transform = `translateY(${(1 - seg(t, T.inbox + 0.08, 0.6)) * 60}px)`; busca.style.opacity = seg(t, T.inbox + 0.08, 0.3, 'power2.out');
  linhasIn.forEach((o, i) => {
    const t0 = T.inbox + 0.12 + i * 0.06;
    o.partes.forEach((p, k) => sobe(p, seg(t, t0 + k * 0.04, 0.6), IN_H));
    o.fio.style.transform = `scaleX(${seg(t, t0, 0.7)})`;
    // selo: aparece e conta para cima (cada passo é um degrau curto)
    const s0 = 1.15 + i * 0.09, a = seg(t, s0, 0.35, 'power2.out');
    o.selo.style.opacity = a; o.selo.style.transform = `translateY(${(1 - seg(t, s0, 0.6)) * 30}px) scale(${0.8 + 0.2 * a})`;
    const passos = SELO_B[i] - SELO_A[i], p = Math.min(1, Math.max(0, (t - s0 - 0.3) / 1.7));
    const n = SELO_A[i] + Math.floor(ease('power2.in')(p) * passos + 1e-6);
    o.selo.textContent = n;
    const pulso = (ease('power2.in')(p) * passos) % 1;
    if (t > s0 + 0.3 && p < 1) o.selo.style.transform += ` scale(${1 + 0.08 * (1 - pulso) * (pulso < 0.3 ? 1 : 0)})`;
  });

  // ---- tela 2
  const lp2 = limpa(t, T.wipe2, 1);
  const vis2 = t >= T.wipe1 + 0.45;
  gChat.style.display = vis2 && !lp2.depois ? 'block' : 'none';
  gChat.style.clipPath = lp2.antes ? 'none' : `inset(0 0 0 ${Math.max(0, CX0 + lp2.b)}px)`;
  chHead.forEach((p, k) => sobe(p, seg(t, T.chat + k * 0.05, 0.6), 110));
  chFundo.style.opacity = 0.55 * seg(t, T.chat, 0.4, 'power2.out');
  entrada.style.transform = `translateY(${(1 - seg(t, T.chat + 0.2, 0.6)) * 120}px)`;
  bolhas.forEach(o => o.b.style.transform = `translateY(${(1 - seg(t, o.t0, 0.6)) * (o.h + 12)}px)`);
  const dIn = seg(t, 6.85, 0.45), dOut = seg(t, 7.3, 0.2, 'power3.in');
  dig.style.transform = `translateY(${((1 - dIn) * 80) + dOut * 80}px)`;
  pontosDig.forEach((p, k) => { const f = 0.5 + 0.5 * Math.sin(2 * Math.PI * (t * 2.4 - k * 0.22)); p.style.transform = `translateY(${-6 * f}px)`; p.style.opacity = 0.5 + 0.5 * f; });
  // botão Ligar IA: aperta, rótulo vira visto
  const aperta = seg(t, T.clique - 0.02, 0.08, 'power2.out') - seg(t, T.clique + 0.06, 0.4);
  bLigar.style.transform = `translateY(${(1 - seg(t, T.chat + 0.15, 0.6)) * 110}px) scale(${1 - 0.05 * aperta})`;
  bLigarRot.style.transform = `translateY(${-seg(t, T.clique + 0.02, 0.22, 'power3.in') * 72}px)`;
  bLigarVisto.style.transform = `translateY(${(1 - seg(t, T.clique + 0.14, 0.6)) * 72}px)`;
  bLigarCk.style.strokeDashoffset = 1 - seg(t, T.clique + 0.2, 0.35, 'power2.out');

  // ---- tela 3
  const lp3 = limpa(t, T.wipe3, 2);
  const vis3 = t >= T.wipe2 + 0.45;
  gFunil.style.display = vis3 && !lp3.depois ? 'block' : 'none';
  gFunil.style.clipPath = lp3.antes ? 'none' : `inset(0 0 0 ${Math.max(0, CX0 + lp3.b)}px)`;
  sobe(tFu, seg(t, T.funil, 0.6), 72);
  fuPilula.style.transform = `translateY(${(1 - seg(t, T.funil + 0.05, 0.6)) * 80}px)`;
  colunas.forEach((o, k) => {
    o.co.style.transform = `translateY(${(1 - seg(t, T.funil + 0.08 + k * 0.06, 0.7)) * 140}px)`;
    o.co.style.opacity = seg(t, T.funil + 0.08 + k * 0.06, 0.25, 'power2.out');
    sobe(o.rot, seg(t, T.funil + 0.2 + k * 0.06, 0.6), 80);
  });
  // contagens
  const solto = seg(t, T.solta, 0.5), chegou = seg(t, 21.75, 0.5);
  colunas[0].num.textContent = chegou > 0.5 ? 4 : 3;
  colunas[1].num.textContent = solto > 0.5 ? 2 : 3;
  colunas[2].num.textContent = solto > 0.5 ? 3 : 2;
  // os cards entram em cascata; na Proposta, os de baixo sobem quando o arrastado sai
  const sobeProp = seg(t, T.solta + 0.1, 0.6, 'power3.inOut');
  const desceNovo = seg(t, 21.6, 0.6, 'power3.inOut');
  cards.forEach((o, i) => {
    let k = o.k;
    if (o.col === 1) k -= sobeProp;
    if (o.col === 0) k += desceNovo;
    const a = seg(t, T.funil + 0.3 + (o.col * 3 + o.k) * 0.05, 0.6);
    o.c.style.left = px(COL_X[o.col] + 18); o.c.style.top = px(CARD_Y(k));
    o.c.style.transform = `translateY(${(1 - a) * 140}px)`; o.c.style.opacity = seg(t, T.funil + 0.3 + (o.col * 3 + o.k) * 0.05, 0.2, 'power2.out');
  });
  // o card arrastado: Proposta (k0) → Fechado (k2)
  const a0 = seg(t, T.funil + 0.3 + 3 * 0.05, 0.6);
  const pg = seg(t, T.pega, 0.15, 'power2.out') - seg(t, T.solta, 0.35);
  const mv = seg(t, T.pega + 0.12, 1.0, 'power3.inOut');
  const ax = mix(COL_X[1] + 18, COL_X[2] + 18, mv), ay = mix(CARD_Y(0), CARD_Y(2), mv) - Math.sin(Math.PI * mv) * 60;
  arrastado.c.style.left = px(ax); arrastado.c.style.top = px(ay);
  arrastado.c.style.transform = `translateY(${(1 - a0) * 140}px) rotate(${3 * pg}deg) scale(${1 + 0.04 * pg})`;
  arrastado.c.style.opacity = seg(t, T.funil + 0.45, 0.2, 'power2.out');
  arrastado.c.style.boxShadow = `0 ${30 * pg}px ${70 * pg}px rgba(0,0,0,${0.55 * pg})`;
  arrastado.c.style.zIndex = 5;
  arrastado.faixa.style.opacity = seg(t, T.solta, 0.3, 'power2.out');
  arrastado.v.style.opacity = seg(t, T.solta + 0.05, 0.2, 'power2.out');
  arrastado.v.style.transform = `scale(${0.7 + 0.3 * seg(t, T.solta + 0.05, 0.5)})`;
  arrastado.ck.style.strokeDashoffset = 1 - seg(t, T.solta + 0.15, 0.35, 'power2.out');
  // card novo que vem da conversa (cena 4)
  const cn = seg(t, 21.75, 0.6);
  cardNovo.c.style.left = px(COL_X[0] + 18); cardNovo.c.style.top = px(CARD_Y(0));
  cardNovo.c.style.clipPath = `inset(0 ${(1 - cn) * 100}% 0 0 round 16px)`;
  cardNovo.c.style.borderColor = `rgba(129,118,255,${0.9 * seg(t, 21.75, 0.3) * (1 - seg(t, 23.0, 0.6))})`;

  // ---- camada flutuante
  [[aviso1, T.aviso1], [aviso2, T.aviso2]].forEach(([o, t0]) => {
    const ai = seg(t, t0, 0.6), ao = seg(t, t0 + 1.55, 0.35, 'power3.in');
    o.a.style.opacity = t < t0 || t > t0 + 1.95 ? 0 : Math.min(1, seg(t, t0, 0.2, 'power2.out')) * (1 - ao);
    o.a.style.transform = `translateZ(170px) translateY(${(1 - ai) * 44 + ao * 30}px) scale(${0.94 + 0.06 * ai})`;
    o.ck.style.strokeDashoffset = 1 - seg(t, t0 + 0.25, 0.35, 'power2.out');
  });
  const bi = seg(t, 20.75, 0.6), bo = seg(t, 23.7, 0.35, 'power3.in');
  balao.style.opacity = t < 20.75 || t > 24.1 ? 0 : Math.min(1, seg(t, 20.75, 0.2, 'power2.out')) * (1 - bo);
  balao.style.transform = `translateZ(260px) translateY(${(1 - bi) * 50 + bo * 30}px) scale(${0.94 + 0.06 * bi})`;

  // fio roxo: do balão até o card novo (px da tela)
  const fp = seg(t, 21.15, 0.7, 'power3.inOut'), fo = seg(t, 23.55, 0.35, 'power3.in');
  if (t > 21.1 && t < 24.0) {
    const r1 = balaoB.getBoundingClientRect(), r2 = cardNovo.c.getBoundingClientRect();
    const x1 = r1.left + r1.width * 0.7, y1 = r1.top, x2 = r2.left + r2.width * 0.5, y2 = r2.bottom;
    const my = Math.min(y1, y2) + Math.abs(y1 - y2) * 0.5;
    fioPath.setAttribute('d', `M${x1} ${y1} C ${x1} ${my}, ${x2} ${my + 60}, ${x2} ${y2}`);
    fioPath.style.strokeDashoffset = 1 - fp; fioPath.style.opacity = 1 - fo;
    const L = fioPath.getTotalLength(), pt = fioPath.getPointAtLength(L * fp);
    fioPonta.setAttribute('cx', pt.x); fioPonta.setAttribute('cy', pt.y); fioPonta.style.opacity = fp > 0.01 ? 1 - fo : 0;
  } else { fioPath.style.opacity = 0; fioPonta.style.opacity = 0; }

  // ---- manchetes: sobem de trás das máscaras, saem por cima
  mGrupos.forEach(g => g.ps.forEach((w, i) => {
    const a = seg(t, g.t0 + i * 0.1, 0.7), b = seg(t, g.t1 + i * 0.06, 0.4, 'power3.in');
    w.style.transform = `translateY(${((1 - a) - b) * (g.lh + 14)}px)`;
  }));

  // ---- tela final
  sobe(fLogo, seg(t, T.fim + 0.1, 0.7), 175);
  sobe(fNome, seg(t, T.fim + 0.25, 0.7), 250);
  sobe(fSub, seg(t, T.fim + 0.45, 0.7), 112);
  const ap2 = seg(t, T.clique2 - 0.02, 0.08, 'power2.out') - seg(t, T.clique2 + 0.06, 0.4);
  fBot.style.transform = `translateY(${(1 - seg(t, T.fim + 0.7, 0.7)) * 160}px) scale(${1 - 0.05 * ap2})`;
  fFio.style.transform = `scaleX(${seg(t, T.fim + 0.9, 1.1, 'power3.inOut')})`;
  fim.style.transform = `translateY(${-14 * seg(t, T.fim, 5.1, 'sine.inOut')}px)`;

  // ---- cursor: Ligar IA, arraste do card, Saiba mais
  const FORA = [1160, 1980];
  let x = FORA[0], y = FORA[1];
  const rb = bLigar.getBoundingClientRect(), b1 = [rb.left + rb.width * 0.55, rb.top + rb.height * 0.6];
  const ra = arrastado.c.getBoundingClientRect(), b2 = [ra.left + ra.width * 0.5, ra.top + ra.height * 0.42];
  const rf = fBot.getBoundingClientRect(), b3 = [rf.left + rf.width * 0.58, rf.top + rf.height * 0.6];
  const arco = (de, para, p, ax, ay) => [mix(de[0], para[0], p) - Math.sin(Math.PI * p) * ax, mix(de[1], para[1], p) + Math.sin(Math.PI * p) * ay];
  if (t >= 5.3 && t < 12) {
    [x, y] = arco(FORA, b1, seg(t, 5.3, 1.15, 'power3.inOut'), 90, 60);
    if (t >= 7.2) [x, y] = arco(b1, [1180, 2000], seg(t, 7.2, 0.6, 'power2.in'), 0, 0);
  } else if (t >= 14.3 && t < 20) {
    [x, y] = arco(FORA, b2, seg(t, 14.3, 1.3, 'power3.inOut'), 120, 50);
    if (t >= 17.5) [x, y] = arco(b2, [1180, 2000], seg(t, 17.5, 0.6, 'power2.in'), 0, 0);
  } else if (t >= 26.5) {
    [x, y] = arco(FORA, b3, seg(t, 26.5, 1.25, 'power3.inOut'), 110, 60);
  }
  const clq = Math.max(seg(t, T.clique - 0.06, 0.07, 'power2.out') - seg(t, T.clique + 0.01, 0.3),
    seg(t, T.pega - 0.06, 0.07, 'power2.out') - seg(t, T.pega + 0.01, 0.15) * 0.4 - seg(t, T.solta, 0.3) * 0.6,
    seg(t, T.clique2 - 0.06, 0.07, 'power2.out') - seg(t, T.clique2 + 0.01, 0.3));
  cursor.style.transformOrigin = '5px 4px';
  cursor.style.transform = `translate(${x - 5}px, ${y - 4}px) scale(${1 - 0.14 * clq})`;
  const aneis = [[T.clique, b1], [T.pega, b2], [T.clique2, b3]];
  anel.style.opacity = 0;
  aneis.forEach(([tc, pnt]) => {
    if (t > tc && t < tc + 0.55) {
      const rp = seg(t, tc, 0.55);
      anel.style.opacity = (1 - seg(t, tc, 0.55, 'power2.in')) * 0.9;
      anel.style.transform = `translate(${pnt[0]}px, ${pnt[1]}px) scale(${0.6 + 0.6 * rp})`;
    }
  });
}

// ---------------------------------------------------------------- legendas (px da tela)
const legenda = document.getElementById('legenda');
const blocos = LEGENDAS.map(b => {
  const bl = el(legenda, 'lbloco'); const fu = el(bl, 'lfundo');
  const ps = b.w.map(([txt], k) => { const s = document.createElement('span'); s.className = 'lpal'; s.textContent = txt; fu.appendChild(s); if (k < b.w.length - 1) fu.appendChild(document.createTextNode(' ')); return s; });
  return { bl, fu, ps, b };
});
function legendas(t) {
  blocos.forEach(({ bl, fu, ps, b }) => {
    const on = t >= b.t0 && t < b.t1;
    bl.style.display = on ? 'block' : 'none';
    if (!on) return;
    fu.style.transform = `translateY(${(1 - seg(t, b.t0, 0.32)) * 100}px)`;
    ps.forEach((s, k) => {
      const [, a, z] = b.w[k];
      const fala = t >= a - 0.03 && (k === b.w.length - 1 ? t < z + 0.25 : t < b.w[k + 1][1] - 0.03);
      s.style.color = fala ? 'var(--roxo)' : (t < a ? 'rgba(232,236,246,0.62)' : 'var(--texto)');
    });
  });
}

// ---------------------------------------------------------------- relógio
const rel = { t: 0 };
const tl = gsap.timeline({ paused: true });
tl.to(rel, { t: DUR, duration: DUR, ease: 'none', onUpdate: () => { render(rel.t); legendas(rel.t); } }, 0);
window.__timelines = window.__timelines || {}; window.__timelines.main = tl;
const tudo = t => { render(t); legendas(t); };
tudo(0);
window.addEventListener('load', () => tudo(tl.time()));
document.fonts.ready.then(() => tudo(tl.time()));
