// Zeltrio CRM + Atendia: anúncio 9:16 de 41 s (problema → solução), estilo interface-escura-3d.
// Clientes e números são fictícios. Um relógio só: render(t) posiciona tudo a partir do tempo.

const DUR = DUR_NOVO;
const W = 1240, H = 1500, CX0 = 150, CX1 = 1200;

// ---------------------------------------------------------------- utilidades
const ease = (() => { const c = {}; return n => c[n] || (c[n] = gsap.parseEase(n)); })();
const seg = (t, ini, dur, curva) => ease(curva || 'expo.out')(Math.min(1, Math.max(0, (t - ini) / dur)));
const mix = (a, b, p) => a + (b - a) * p;
const px = v => v + 'px';
const el = (pai, cls, css, html) => { const d = document.createElement('div'); if (cls) d.className = cls; Object.assign(d.style, css || {}); if (html != null) d.innerHTML = html; pai.appendChild(d); return d; };
const VISTO = (tam, esp, cor) => `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24"><path class="ck" d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`;
const sobe = (e, a, dist) => { e.style.transform = `translateY(${(1 - a) * dist}px)`; };
const revela = (e, a, dist) => { e.style.clipPath = a >= 1 ? 'none' : `inset(${(1 - a) * 100}% 0 0 0 round 28px)`; e.style.transform = `translateY(${(1 - a) * (dist || 30)}px)`; e.style.visibility = a <= 0 ? 'hidden' : 'visible'; };
const brl = v => 'R$ ' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const milhar = v => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const LOGO = s => `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#5B4BF5"/><path d="M9 9.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8.2L10 25v-3.5H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" fill="#fff"/><path d="M12.2 13.2h7.6l-7.6 5.6h7.6" fill="none" stroke="#5B4BF5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// "rolo": texto que troca rolando dentro de uma máscara. passos = [[tempo, texto], ...]
function rolo(pai, cls, css, passos) {
  const caixa = el(pai, cls, css);
  const m = el(caixa, '', { position: 'relative', overflow: 'hidden', height: '100%' });
  const a = el(m, '', { position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap' });
  const b = el(m, '', { position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap' });
  const largura = Math.max(...passos.map(p => p[1].length));
  return { caixa, render(t) {
    let i = 0; for (let k = 0; k < passos.length; k++) if (t >= passos[k][0]) i = k;
    const p = seg(t, passos[i][0], 0.45, 'power3.out'), h = caixa.offsetHeight || 60;
    a.textContent = passos[i][1]; b.textContent = i > 0 ? passos[i - 1][1] : '';
    a.style.transform = `translateY(${i > 0 ? (1 - p) * h : 0}px)`; b.style.transform = `translateY(${-p * h}px)`;
  } };
}

// ---------------------------------------------------------------- moldura do app
const app = document.getElementById('app'), flutua = document.getElementById('flutua');
el(app, 'hl', { left: 0, top: px(64), width: px(W) });
[28, 52, 76].forEach(x => el(app, 'bola', { left: px(x - 7), top: px(25), width: px(14), height: px(14), background: 'var(--linha)' }));
el(app, 'barra', { left: px(470), top: px(18), width: px(300), height: px(28), background: 'rgba(232,236,246,0.04)', border: '1px solid var(--linha)' });
el(app, 'vl', { left: px(110), top: px(64), height: px(H - 64) });
el(app, '', { position: 'absolute', left: px(31), top: px(94), width: px(48), height: px(48) }, LOGO(48));
const destaque = el(app, '', { position: 'absolute', left: px(22), width: px(66), height: px(66), borderRadius: '16px', background: 'rgba(129,118,255,0.16)' });
const ICON_Y = i => 190 + i * 90;
for (let i = 0; i < 6; i++) el(app, 'barra', { left: px(41), top: px(ICON_Y(i) + 19), width: px(28), height: px(28), borderRadius: '8px', background: 'var(--esq2)' });

// ---------------------------------------------------------------- cena 1: caixa de conversas lotando
const gInbox = el(app, 'g');
const tIn = el(el(gInbox, 'mascara', { left: px(CX0), top: px(96), width: px(600), height: px(72) }), 'titulo', {}, 'Loja do Marcos');
const naoLidas = rolo(gInbox, 'pilula', { left: px(CX1 - 320), top: px(106), width: px(250), background: 'var(--painel2)', border: '1px solid var(--linha)', color: 'var(--apagado)' },
  [[0, '14 sem resposta'], [0.9, '17 sem resposta'], [1.5, '21 sem resposta'], [2.1, '26 sem resposta'], [2.8, '31 sem resposta']]);
el(gInbox, 'hl', { left: px(CX0), top: px(196), width: px(CX1 - CX0) });
const listaIn = el(gInbox, '', { position: 'absolute', left: 0, top: px(214), width: px(W), height: px(H - 214), overflow: 'hidden' });
// [iniciais, nome, prévia, hora, selo inicial, selo final, chegada]
const CONVERSAS = [
  ['LP', 'Lucas Pereira', 'Bom dia! Tem desconto à vista?', '09:12', 2, 4, -4],
  ['BA', 'Beatriz Alves', 'Quero fechar, como faço o pagamento?', '10:05', 1, 3, -3],
  ['RC', 'Rafael Costa', 'Qual o endereço de vocês?', '11:20', 3, 5, -2],
  ['FS', 'Fernanda Souza', 'Oi, tem alguém aí?', '12:41', 2, 6, -1],
  ['RL', 'Renato Lima', 'Consegue me mandar o orçamento?', '12:58', 1, 3, 0.9],
  ['JR', 'Juliana Rocha', 'Ainda tem horário hoje?', '13:30', 1, 2, 1.5],
  ['CM', 'Carlos Mendes', 'Vocês atendem no sábado?', '13:47', 1, 2, 2.1],
  ['AP', 'Ana Paula', 'Oi! Qual o valor do pacote completo?', '14:02', 1, 1, 2.8],
];
const IN_H = 144;
const linhasIn = CONVERSAS.map(([ini, nome, prev, hora, s0, s1, cheg]) => {
  const l = el(listaIn, 'linhaIn', { top: 0 });
  const av = el(l, 'ini', { left: 0, top: px(26), width: px(80), height: px(80), fontSize: '28px', lineHeight: '80px' }, ini);
  const n = el(l, 'nome', { left: px(104), top: px(26), fontSize: '35px' }, nome);
  const p = el(l, 'prev', { left: px(104), top: px(74), fontSize: '29px' }, prev);
  const h = el(l, 'hora', { right: px(4), top: px(30) }, hora);
  const selo = el(l, 'selo', { right: 0, top: px(76) });
  const fio = el(l, 'hl', { left: px(104), top: px(IN_H - 1), width: px(886), transformOrigin: '0 50%' });
  return { l, partes: [av, n, p, h], fio, selo, s0, s1, cheg };
});

// ---------------------------------------------------------------- cabeçalho de conversa (cenas 2 e 4)
function cabecalho(g, status) {
  const ps = [];
  ps.push(el(g, 'ini', { left: px(CX0), top: px(92), width: px(80), height: px(80), fontSize: '28px', lineHeight: '80px' }, 'AP'));
  ps.push(el(g, 'nome', { left: px(CX0 + 102), top: px(96), fontSize: '34px' }, 'Ana Paula'));
  ps.push(el(g, 'prev', { left: px(CX0 + 102), top: px(140), fontSize: '22px' }, status));
  el(g, 'hl', { left: px(111), top: px(204), width: px(W - 111) });
  return ps;
}

// ---------------------------------------------------------------- cena 2: Ana espera e desiste
const gChat1 = el(app, 'g');
const cab1 = cabecalho(gChat1, 'WhatsApp');
const rel1 = rolo(gChat1, 'relogio', { right: px(110), top: px(102), width: px(150) }, [[0, '14:02'], [6.15, '14:40'], [7.55, '16:05']]);
cab1.push(rel1.caixa);
function bolha(g, tipo, x, y, txt, hora, lado) {
  const b = el(g, 'bolha ' + tipo, { top: px(y) }, txt + `<span class="bh">${hora}</span>`);
  if (lado === 'd') b.style.right = px(W - x); else b.style.left = px(x);
  return b;
}
const ch1 = [
  [bolha(gChat1, 'cli', CX0, 260, 'Oi! Qual o valor do pacote completo?', '14:02'), 4.9],
  [bolha(gChat1, 'cli', CX0, 410, 'Ainda está aí?', '14:40'), 6.4],
  [bolha(gChat1, 'cli', CX0, 560, 'Deixa, já fechei com outra loja.', '16:05'), 7.8],
];
const perdido = el(gChat1, 'pilula', { left: px(CX0), top: px(730), background: 'rgba(255,123,114,0.12)', border: '2px solid var(--alerta)', color: 'var(--alerta)' }, 'Cliente perdido');
const semResp = el(gChat1, 'prev', { left: px(CX0 + 4), top: px(820), fontSize: '24px' }, 'Nenhuma resposta enviada');

// ---------------------------------------------------------------- cena 4: a IA responde de madrugada
const gChat2 = el(app, 'g');
const cab2 = cabecalho(gChat2, 'Atendia: IA');
const rel2 = rolo(gChat2, 'relogio', { left: px(600), top: px(102), width: px(150) }, [[0, '23:47']]);
cab2.push(rel2.caixa);
const bLigar = el(gChat2, 'botao', { left: px(860), top: px(98), width: px(260), height: px(72) });
const bLigarRot = el(bLigar, 'botaoRotulo', { fontSize: '28px', lineHeight: '72px' }, 'Ligar IA');
const bLigarOn = el(bLigar, 'botaoVisto', { gap: '10px', color: '#fff', fontSize: '26px', fontWeight: 600 }, VISTO(32, 3, '#fff') + '<span>IA ligada</span>');
const bLigarCk = bLigarOn.querySelector('.ck');
cab2.push(bLigar);
const ia1 = bolha(gChat2, 'ia', 1120, 430, 'Oi, Ana! O pacote completo sai por R$&nbsp;189. Quer que eu reserve um horário?', '23:47', 'd');
el(ia1, 'tagIA', {}, 'IA');
const ia2 = bolha(gChat2, 'ia', 1120, 800, 'Reservado: sábado, 10h. Te mando a confirmação por aqui.', '23:48', 'd');
el(ia2, 'tagIA', {}, 'IA');
const ch2 = [
  [bolha(gChat2, 'cli', CX0, 230, 'Oi! Qual o valor do pacote completo?', '23:47'), 16.4],
  [ia1, 17.9],
  [bolha(gChat2, 'cli', CX0, 645, 'Quero! Sábado de manhã?', '23:48'), 19.7],
  [ia2, 20.75],
];
function digitando(g, y) {
  const d = el(g, 'bolha ia', { right: px(W - 1120), top: px(y), width: px(150), height: px(76), padding: 0 });
  const ps = [0, 1, 2].map(k => el(d, 'bola', { left: px(40 + k * 28), top: px(31), width: px(14), height: px(14), background: '#fff' }));
  return { d, ps };
}
const dig1 = digitando(gChat2, 430), dig2 = digitando(gChat2, 800);

// ---------------------------------------------------------------- clientes (fictícios) do funil
// [iniciais, nome, valor, dúvida na bagunça, coluna, posição]
const CLIENTES = [
  ['RC', 'Rafael Costa', 260, 'Orçamento?', 0, 0], ['LP', 'Lucas Pereira', 540, '', 0, 1], ['PG', 'Patrícia Gomes', 230, 'Retorno?', 0, 2], ['BA', 'Beatriz Alves', 950, '', 0, 3],
  ['CM', 'Carlos Mendes', 450, 'Quem atendeu?', 1, 0], ['RL', 'Renato Lima', 320, '', 1, 1], ['CD', 'Camila Duarte', 410, 'Pagou?', 1, 2],
  ['AP', 'Ana Paula', 189, 'Respondeu?', 2, 0], ['FS', 'Fernanda Souza', 780, '', 2, 1], ['TR', 'Thiago Ribeiro', 690, 'Esperando...', 2, 2],
  ['JR', 'Juliana Rocha', 1200, '', 3, 0], ['DM', 'Diego Martins', 1650, 'Retorno?', 3, 1],
];
function cardHTML(pai, [ini, nome, val], fechado) {
  const c = el(pai, 'card');
  el(c, 'ini', {}, ini);
  el(c, 'nome', {}, nome);
  el(c, 'val', {}, brl(val));
  const faixa = el(c, 'faixa'); faixa.style.opacity = fechado ? 1 : 0;
  const ok = el(c, 'ok', {}, VISTO(22, 3.2, '#fff')); ok.style.opacity = fechado ? 1 : 0;
  const ck = ok.querySelector('.ck'); ck.style.strokeDashoffset = fechado ? 0 : 1;
  return { c, faixa, ok, ck };
}

// ---------------------------------------------------------------- cena 5: o funil do Zeltrio CRM
const gFunil = el(app, 'g');
const tFu = el(el(gFunil, 'mascara', { left: px(CX0), top: px(96), width: px(600), height: px(72) }), 'titulo', {}, 'Funil de vendas');
const COL_X = [0, 1, 2, 3].map(c => CX0 + c * 267), COL_ROT = ['Novo', 'Orçamento', 'Negociação', 'Fechado'];
const colunas = COL_X.map((x, c) => {
  const co = el(gFunil, 'coluna', { left: px(x) });
  const rot = el(el(co, 'mascara', { left: 0, top: 0, width: px(250), height: px(60) }), 'colRot', {}, COL_ROT[c]);
  const num = el(co, 'colNum');
  const val = el(co, 'colVal');
  return { co, rot, num, val };
});
const CARD_Y = k => 320 + k * 168;
const cardsApp = CLIENTES.map(cl => ({ cl, col: cl[4], k: cl[5], ...cardHTML(gFunil, cl, cl[4] === 3) }));
const ANA = 7;

// ---------------------------------------------------------------- cena 6: painel de resultados
const gPainel = el(app, 'g');
const tPa = el(el(gPainel, 'mascara', { left: px(CX0), top: px(96), width: px(700), height: px(72) }), 'titulo', {}, 'Painel do mês');
const KPIS = [['Vendas do mês', v => brl(v), 28450, '+32% no mês'], ['Clientes atendidos', v => milhar(v), 1284, 'todos respondidos'], ['Tempo de resposta', v => Math.round(v) + ' s', 3, 'antes: 2 horas']];
const kpis = KPIS.map(([rot, fmt, alvo, delta], i) => {
  const k = el(gPainel, 'kpi', { left: px(CX0 + i * 360) });
  el(k, 'kpiRot', {}, rot);
  const v = el(k, 'kpiVal');
  const d = el(k, 'kpiDelta', {}, delta);
  return { k, v, d, fmt, alvo };
});
const graf = el(gPainel, '', { position: 'absolute', left: px(CX0), top: px(430), width: px(CX1 - CX0), height: px(560), borderRadius: '20px', background: 'var(--painel2)', border: '1px solid var(--linha)' });
el(graf, 'kpiRot', {}, 'Vendas por semana');
const PTS = [[0, 330], [1, 318], [2, 300], [3, 306], [4, 268], [5, 240], [6, 214], [7, 170], [8, 150], [9, 110], [10, 86], [11, 52]];
const gx = i => 40 + i * 88, gy = v => 120 + v;
const dLinha = PTS.map(([i, v], k) => `${k ? 'L' : 'M'}${gx(i)} ${gy(v)}`).join(' ');
graf.insertAdjacentHTML('beforeend', `<svg width="1050" height="560" style="position:absolute;left:0;top:0">
  ${[0, 1, 2, 3].map(r => `<line x1="40" x2="1010" y1="${150 + r * 100}" y2="${150 + r * 100}" stroke="#25304A" stroke-width="1"/>`).join('')}
  <path class="area" d="${dLinha} L${gx(11)} 470 L${gx(0)} 470 Z" fill="rgba(129,118,255,0.12)"/>
  <path class="linha" d="${dLinha}" fill="none" stroke="#8176FF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
  <circle class="ponta" r="12" fill="#8176FF" cx="${gx(11)}" cy="${gy(52)}"/></svg>`);
const gArea = graf.querySelector('.area'), gLinha = graf.querySelector('.linha'), gPonta = graf.querySelector('.ponta');

// ---------------------------------------------------------------- avisos flutuantes
function novoAviso(x, y, w, txt, sub) {
  const a = el(flutua, 'aviso', { left: px(x), top: px(y), width: px(w), height: px(124) });
  const bola = el(a, 'avisoBola', {}, VISTO(36, 3.2, '#fff'));
  el(a, 'avisoTxt', {}, txt); el(a, 'avisoSub', {}, sub);
  return { a, ck: bola.querySelector('.ck') };
}
const aviso1 = novoAviso(300, 620, 640, 'Respondido em 3 s', 'Ana Paula · 23:47');
const aviso2 = novoAviso(380, 700, 600, 'Venda fechada', 'Ana Paula · R$ 189');

const limpezas = [0, 1, 2].map(() => { const l = el(app, 'limpeza'); Object.assign(l.style, { left: 0, top: px(80), height: px(H - 100) }); return l; });

// ---------------------------------------------------------------- a bagunça: cards soltos em 3D (px da tela)
const nuvem = document.getElementById('nuvem');
const CAOS = [[230, 640, -200, 20, -25, -12], [770, 610, -500, -15, 30, 10], [520, 830, 150, 10, 15, -6], [190, 1010, -350, -25, 20, 14], [880, 930, 0, 18, -20, -9], [430, 1160, -650, 25, -10, 8],
  [720, 1200, 250, -12, 25, -14], [270, 1350, 50, 15, -30, 6], [900, 1390, -300, -20, 10, 12], [560, 1470, -100, 12, -15, -10], [150, 780, 300, -18, 12, 8], [960, 760, 200, 22, -18, -6]];
const GIRO = [[14, -9, 6], [-10, 12, -5], [8, 10, 7], [-12, -8, -6], [11, 9, 5], [-9, 13, -7], [10, -11, 6], [-13, 7, -5], [9, 12, 8], [-11, -10, 6], [12, 8, -7], [-8, -12, 5]];
const ncards = CLIENTES.map((cl, i) => {
  const n = el(nuvem, 'ncard');
  const c = cardHTML(n, cl, false);
  const duv = cl[3] ? el(n, 'duvida', {}, cl[3]) : null;
  return { n, duv, ...c };
});

// ---------------------------------------------------------------- manchetes (px da tela)
const manchete = document.getElementById('manchete');
const MANCHETES = [
  [['Esse é', 'o Marcos.'], CUE.marcos - 0.3, CUE.whats + 0.55, 132],
  [['Mensagens', 'sem fim.'], CUE.mensagens - 0.2, 9.85, 132],
  [['Uma cliente', 'esperando...'], CUE.ana - 0.2, CUE.comprado - 0.45, 120],
  [['Cliente', 'perdida.'], CUE.comprado - 0.2, 17.9, 132],
  [['Tudo', 'bagunçado.'], CUE.fim - 0.1, CUE.ate1 - 0.35, 132],
  [['Resposta', 'na hora.'], CUE.agora + 0.25, CUE.ate - 0.45, 132],
  [['Até tarde', 'da noite.'], CUE.ate - 0.2, CUE.eo - 0.5, 132],
  [['Tudo no', 'lugar.'], CUE.eo + 0.2, CUE.resultado - 0.6, 132],
  [['Voltou a', 'respirar.'], CUE.resultado + 0.1, CUE.dispararam - 0.45, 132],
  [['Vendas', 'lá em cima.'], CUE.dispararam - 0.25, CUE.fimCta - 0.45, 132],
];
const mGrupos = MANCHETES.map(([linhas, t0, t1, tam]) => {
  const lh = Math.round(tam * 1.12);
  const ps = linhas.map((txt, i) => { const m = el(manchete, 'mmask', { top: px(i * (lh - 6)), height: px(lh + 14) }); return el(m, 'mpal', { fontSize: px(tam), lineHeight: px(lh) }, txt); });
  return { ps, t0, t1, lh };
});

// ---------------------------------------------------------------- tela final
const fim = document.getElementById('fim');
const fLogo = el(el(fim, 'mascara', { left: px(72), top: px(560), width: px(170), height: px(170) }), '', { position: 'absolute', left: 0, top: 0 }, LOGO(156));
const fNome = el(el(fim, 'mascara', { left: px(60), top: px(760), width: px(1000), height: px(250) }), 'mpal', { left: px(8), fontSize: '208px', lineHeight: '240px', fontWeight: 700, letterSpacing: '-0.045em' }, 'Zeltrio');
const fSub = el(el(fim, 'mascara', { left: px(72), top: px(1010), width: px(1000), height: px(110) }), 'mpal', { fontSize: '84px', lineHeight: '104px', fontWeight: 600, letterSpacing: '-0.03em', color: 'var(--apagado)' }, 'CRM + Atendia');
const fBot = el(el(fim, 'mascara', { left: px(72), top: px(1220), width: px(520), height: px(160) }), 'botao', { left: 0, top: 0, width: px(480), height: px(136), borderRadius: '28px' });
el(fBot, 'botaoRotulo', { fontSize: '50px', lineHeight: '136px' }, 'Saiba mais');
const fFio = el(fim, 'hl', { left: px(72), top: px(1430), width: px(936), transformOrigin: '0 50%' });

const cursor = document.getElementById('cursor'), anel = document.getElementById('anel'), pontos = document.getElementById('pontos');

// ---------------------------------------------------------------- câmera: [centro x, centro y, escala, rotX, rotY, rotZ]
const CAM = {
  A: [610, 1330, 0.84, 30, 0, -8], B: [526, 1250, 0.95, 4, 0, 0], C: [520, 1240, 0.98, 3, 0, 0],
  P: [600, 1290, 0.86, 12, -10, 2],      // a espera: leve virada
  X: [640, 3300, 0.78, 34, 12, -6],      // sai por baixo
  E: [492, 1240, 0.98, 0, 0, 0],         // funil: plano exato (os cards pousam nele)
  D: [600, 1260, 0.92, 12, -10, 2],      // painel: virada final
};
const mixC = (a, b, p) => a.map((v, i) => mix(v, b[i], p));
function camera(t) {
  let c = CAM.A;
  c = mixC(c, CAM.B, seg(t, 0.4, 1.2, 'power3.inOut'));
  c = mixC(c, CAM.C, seg(t, 4.0, 1.1, 'power3.inOut'));
  c = mixC(c, CAM.P, seg(t, 7.3, 1.4, 'power3.inOut'));
  c = mixC(c, CAM.X, seg(t, 9.55, 1.0, 'power3.in'));
  c = mixC(c, CAM.C, seg(t, 15.8, 1.3, 'power3.out'));
  c = mixC(c, CAM.E, seg(t, 23.4, 0.9, 'power3.inOut'));
  c = mixC(c, CAM.D, seg(t, 32.6, 1.3, 'power3.inOut'));
  c = mixC(c, CAM.X, seg(t, 35.1, 1.0, 'power3.in'));
  const w = 2 * Math.PI * t / 10;
  return { c, dx: 9 * Math.sin(w), dy: 7 * Math.sin(w + Math.PI / 2) };
}

function limpa(t, t0, i) {
  const d = 0.75, b = seg(t, t0, d, 'power3.inOut') * (W - CX0 + 40) - 20;
  const on = t > t0 + 0.02 && t < t0 + d;
  limpezas[i].style.opacity = on ? Math.min(1, seg(t, t0, 0.12, 'power2.out')) * (1 - seg(t, t0 + d - 0.14, 0.14, 'power2.in')) : 0;
  limpezas[i].style.transform = `translateX(${CX0 + b}px)`;
  return { b, antes: t < t0, depois: t >= t0 + d };
}
function mostra(g, t, tin, lp) {
  const on = t >= tin && !(lp && lp.depois);
  g.style.display = on ? 'block' : 'none';
  g.style.clipPath = !lp || lp.antes ? 'none' : `inset(0 0 0 ${Math.max(0, CX0 + lp.b)}px)`;
  return on;
}

// ---------------------------------------------------------------- o quadro
function render(t, tr) {
  const { c, dx, dy } = camera(t);
  const [cx, sc, rx, ry, rz] = [c[0], c[2], c[3], c[4], c[5]];
  const cy = c[1] + seg(tr, CUE.resultado - 0.55, 0.8, 'power3.in') * 1900;
  document.getElementById('palco').style.display = tr > 23.8 && tr < CUE.resultado + 0.4 ? 'block' : 'none';
  const camT = `translate(${cx + dx - W / 2}px, ${cy + dy - H / 2}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
  app.style.transform = camT; flutua.style.transform = camT;
  pontos.style.transform = `translate(${(cx + dx - 600) * 0.3}px, ${(Math.min(cy, 1800) + dy - 1300) * 0.3}px) scale(${0.92 + sc * 0.1})`;
  const ip = [[4.2, 1], [23.8, 2], [31.0, 3]].reduce((s, [ti]) => s + seg(t, ti, 0.5, 'power3.inOut'), 0);
  destaque.style.top = px(ICON_Y(0) + ip * 90);

  // ---- cena 1: conversas chegando
  const lpA = limpa(t, 4.0, 0);
  if (mostra(gInbox, t, 0, lpA)) {
    sobe(tIn, seg(t, 0.1, 0.6), 72);
    naoLidas.caixa.style.transform = `translateY(${(1 - seg(t, 0.2, 0.6)) * 80}px)`; naoLidas.render(t);
    linhasIn.forEach((o, i) => {
      let idx = 0;
      linhasIn.forEach(q => { if (q.cheg > o.cheg) idx += q.cheg < 0 ? 1 : seg(t, q.cheg, 0.55, 'power3.inOut'); });
      o.l.style.top = px(idx * IN_H);
      if (o.cheg < 0) {
        const t0 = 0.12 + (3 - (o.cheg + 4)) * 0.06;
        o.partes.forEach((p, k) => sobe(p, seg(t, t0 + k * 0.04, 0.6), IN_H));
        o.fio.style.transform = `scaleX(${seg(t, t0, 0.7)})`;
        o.l.style.clipPath = 'none'; o.l.style.visibility = 'visible';
      } else {
        const a = seg(t, o.cheg, 0.6);
        o.partes.forEach(p => p.style.transform = 'none');
        o.l.style.visibility = t < o.cheg ? 'hidden' : 'visible';
        o.l.style.clipPath = `inset(0 0 ${(1 - a) * 100}% 0)`;
        o.l.style.transform = `translateX(${(1 - a) * -40}px)`;
        o.fio.style.transform = `scaleX(${a})`;
      }
      const s0 = Math.max(0.8, o.cheg + 0.15), p = Math.min(1, Math.max(0, (t - s0) / (3.7 - s0)));
      o.selo.textContent = o.s0 + Math.floor(p * (o.s1 - o.s0) + 1e-6);
      const ap = seg(t, Math.max(0.6, o.cheg + 0.1), 0.4, 'power2.out');
      o.selo.style.opacity = ap; o.selo.style.transform = `scale(${0.8 + 0.2 * ap})`;
    });
  }

  // ---- cena 2: a espera da Ana
  if (mostra(gChat1, t, 4.45, t < 15 ? null : { depois: true })) {
    cab1.forEach((p, k) => sobe(p, seg(t, 4.55 + k * 0.05, 0.6), 120));
    rel1.render(t);
    const tic = Math.max(seg(t, 6.15, 0.12, 'power2.out') - seg(t, 6.27, 0.4), seg(t, 7.55, 0.12, 'power2.out') - seg(t, 7.67, 0.4));
    rel1.caixa.style.transform = `translateY(${(1 - seg(t, 4.75, 0.6)) * 120}px) scale(${1 + 0.12 * tic})`;
    rel1.caixa.style.borderColor = tic > 0.05 ? 'var(--roxo)' : 'var(--linha)';
    ch1.forEach(([b, t0]) => { revela(b, seg(t, t0, 0.55), 40); b.style.opacity = 1 - 0.35 * seg(t, 8.5, 0.6, 'power2.out'); });
    const pp = seg(t, 8.45, 0.55);
    perdido.style.clipPath = `inset(0 ${(1 - pp) * 100}% 0 0 round 999px)`; perdido.style.visibility = pp > 0 ? 'visible' : 'hidden';
    sobe(semResp, seg(t, 8.75, 0.6), 50); semResp.style.opacity = seg(t, 8.75, 0.3, 'power2.out');
  }

  // ---- cena 4: Atendia responde
  const lpB = limpa(t, 23.6, 1);
  if (mostra(gChat2, t, 15.0, lpB)) {
    cab2.forEach((p, k) => sobe(p, seg(t, 15.85 + k * 0.05, 0.6), 120));
    rel2.render(t);
    ch2.forEach(([b, t0]) => revela(b, seg(t, t0, 0.55), 40));
    [[dig1, 17.3, 17.85], [dig2, 20.2, 20.7]].forEach(([o, a, z]) => {
      const on = t >= a && t < z;
      o.d.style.visibility = on ? 'visible' : 'hidden';
      o.d.style.transform = `translateY(${(1 - seg(t, a, 0.35)) * 30}px)`;
      o.ps.forEach((p, k) => { const f = 0.5 + 0.5 * Math.sin(2 * Math.PI * (t * 2.6 - k * 0.22)); p.style.transform = `translateY(${-6 * f}px)`; p.style.opacity = 0.45 + 0.55 * f; });
    });
    const aperta = seg(t, 16.88, 0.08, 'power2.out') - seg(t, 16.96, 0.4);
    bLigar.style.transform = `translateY(${(1 - seg(t, 16.0, 0.6)) * 120}px) scale(${1 - 0.05 * aperta})`;
    bLigarRot.style.transform = `translateY(${-seg(t, 16.92, 0.22, 'power3.in') * 72}px)`;
    bLigarOn.style.transform = `translateY(${(1 - seg(t, 17.04, 0.6)) * 72}px)`;
    bLigarCk.style.strokeDashoffset = 1 - seg(t, 17.1, 0.35, 'power2.out');
  }

  // ---- cena 5: o funil se organiza
  const lpC = limpa(t, 30.8, 2);
  if (mostra(gFunil, t, 24.05, lpC)) {
    sobe(tFu, seg(t, 24.1, 0.6), 72);
    colunas.forEach((o, k) => {
      const a = seg(t, 24.15 + k * 0.06, 0.7);
      o.co.style.transform = `translateY(${(1 - a) * 140}px)`; o.co.style.opacity = seg(t, 24.15 + k * 0.06, 0.25, 'power2.out');
      sobe(o.rot, seg(t, 24.3 + k * 0.06, 0.6), 60);
    });
  }
  const solto = seg(t, 29.1, 0.5);
  const conta = [4, 3, solto > 0.5 ? 2 : 3, solto > 0.5 ? 3 : 2];
  colunas.forEach((o, k) => { o.num.textContent = conta[k]; });
  const somaCol = [0, 1, 2, 3].map(cc => CLIENTES.filter(cl => cl[4] === cc).reduce((s, cl) => s + cl[2], 0));
  colunas[0].val.textContent = brl(somaCol[0]); colunas[1].val.textContent = brl(somaCol[1]);
  colunas[2].val.textContent = brl(somaCol[2] - 189 * seg(t, 29.1, 0.6, 'power2.out'));
  colunas[3].val.textContent = brl(somaCol[3] + 189 * seg(t, 29.1, 0.6, 'power2.out'));
  colunas[3].val.style.color = t > 29.1 && t < 30.4 ? 'var(--roxo)' : 'var(--apagado)';
  // posições no app (Proposta/Negociação sobem quando a Ana sai)
  const sobeNeg = seg(t, 29.2, 0.6, 'power3.inOut');
  const pg = seg(t, 28.0, 0.15, 'power2.out') - seg(t, 29.1, 0.35);
  const mv = seg(t, 28.12, 1.0, 'power3.inOut');
  cardsApp.forEach((o, i) => {
    let x = COL_X[o.col] + 12, y = CARD_Y(o.k);
    if (i === ANA) { x = mix(COL_X[2] + 12, COL_X[3] + 12, mv); y = mix(CARD_Y(0), CARD_Y(2), mv) - Math.sin(Math.PI * mv) * 60; }
    else if (o.col === 2) y = CARD_Y(o.k - sobeNeg);
    o.c.style.left = px(x); o.c.style.top = px(y);
    o.c.style.transform = i === ANA ? `rotate(${3 * pg}deg) scale(${1 + 0.05 * pg})` : 'none';
    o.c.style.boxShadow = i === ANA ? `0 ${30 * pg}px ${70 * pg}px rgba(0,0,0,${0.55 * pg})` : 'none';
    o.c.style.zIndex = i === ANA ? 5 : 1;
  });
  const ana = cardsApp[ANA];
  ana.faixa.style.opacity = seg(t, 29.1, 0.3, 'power2.out');
  ana.ok.style.opacity = seg(t, 29.15, 0.2, 'power2.out'); ana.ok.style.transform = `scale(${0.7 + 0.3 * seg(t, 29.15, 0.5)})`;
  ana.ck.style.strokeDashoffset = 1 - seg(t, 29.25, 0.35, 'power2.out');

  // ---- os cards: explodem na bagunça (cena 3) e pousam no funil (cena 5)
  ncards.forEach((o, i) => {
    const [x0, y0, z0, a0, b0, c0] = CAOS[i], [wa, wb, wc] = GIRO[i];
    const tb = 10.25 + i * 0.05, sai = 10.05;
    const tg = Math.max(0, t - tb);
    let x = x0 + 18 * Math.sin(tg * 0.9 + i), y = y0 + 14 * Math.sin(tg * 0.7 + i * 2), z = z0, ra = a0 + wa * tg, rb = b0 + wb * tg, rc = c0 + wc * tg, s = 1;
    const ex = seg(t, tb, 1.1);                                   // explosão a partir do centro
    z += 120; x = mix(540, x, ex); y = mix(1650, y, ex); z = mix(-900, z, ex); ra *= ex; rb *= ex; rc *= ex; s = mix(0.9, 1.4, ex);
    const pk = seg(t, 15.0 + i * 0.015, 0.55, 'power3.in');          // estaciona acima do quadro
    y = mix(y, -420 - (i % 4) * 60, pk); z = mix(z, -300, pk);
    // pouso: do alto até o card do funil
    const tl0 = 24.45 + i * 0.09, pl = seg(t, tl0, 1.0, 'power3.inOut'), pousou = t >= tl0 + 1.0;
    if (t >= tl0 && !pousou) {
      const r = cardsApp[i].c.getBoundingClientRect(), ts = r.width / 226;
      x = mix(x, r.left + r.width / 2, pl); y = mix(y, r.top + r.height / 2, pl) - Math.sin(Math.PI * pl) * 80; z = mix(z, 0, pl);
      ra = mix(ra, 0, pl); rb = mix(rb, 0, pl); rc = mix(rc, 0, pl); s = mix(s, ts, pl);
    }
    const ativo = t >= tb && !pousou && t < 31;
    o.n.style.display = ativo ? 'block' : 'none';
    o.n.style.transform = `translate3d(${x - 113}px, ${y - 75}px, ${z}px) rotateX(${ra}deg) rotateY(${rb}deg) rotateZ(${rc}deg) scale(${s})`;
    if (o.duv) { const td = TAGT[i]; o.duv.style.opacity = (1 - seg(t, 15.0, 0.3, 'power2.in')); o.duv.style.transform = `translateY(${(1 - seg(tr, td, 0.5)) * 30}px)`; o.duv.style.clipPath = `inset(0 ${(1 - seg(tr, td, 0.4)) * 100}% 0 0 round 999px)`; }
    cardsApp[i].c.style.visibility = pousou ? 'visible' : 'hidden';
  });

  // ---- cena 6: painel
  if (mostra(gPainel, t, 999, null)) {
    sobe(tPa, seg(t, 31.3, 0.6), 72);
    kpis.forEach((o, i) => {
      const a = seg(t, 31.4 + i * 0.08, 0.7);
      o.k.style.transform = `translateY(${(1 - a) * 140}px)`; o.k.style.opacity = seg(t, 31.4 + i * 0.08, 0.25, 'power2.out');
      const p = seg(t, 31.7 + i * 0.1, 1.8, 'power3.out');
      o.v.textContent = o.fmt(i === 2 ? mix(7200, 3, p) : o.alvo * p);
      if (i === 2) o.v.textContent = p < 0.97 ? Math.max(3, Math.round(mix(120, 3, p))) + ' s' : '3 s';
    });
    const ga = seg(t, 31.55, 0.7);
    graf.style.transform = `translateY(${(1 - ga) * 160}px)`; graf.style.opacity = seg(t, 31.55, 0.25, 'power2.out');
    const lp = seg(t, 31.9, 1.5, 'power2.inOut');
    gLinha.style.strokeDashoffset = 1 - lp;
    gArea.style.clipPath = `inset(0 ${(1 - lp) * 100}% 0 0)`;
    const L = gLinha.getTotalLength(), pt = gLinha.getPointAtLength(L * lp);
    gPonta.setAttribute('cx', pt.x); gPonta.setAttribute('cy', pt.y); gPonta.style.opacity = lp > 0.01 ? 1 : 0;
  }

  // ---- avisos
  [[aviso1, 21.9], [aviso2, 29.45]].forEach(([o, t0]) => {
    const ai = seg(t, t0, 0.6), ao = seg(t, t0 + 1.45, 0.35, 'power3.in');
    o.a.style.opacity = t < t0 || t > t0 + 1.85 ? 0 : Math.min(1, seg(t, t0, 0.2, 'power2.out')) * (1 - ao);
    o.a.style.transform = `translateZ(170px) translateY(${(1 - ai) * 44 + ao * 30}px) scale(${0.94 + 0.06 * ai})`;
    o.ck.style.strokeDashoffset = 1 - seg(t, t0 + 0.25, 0.35, 'power2.out');
  });

  // ---- manchetes
  mGrupos.forEach(g => g.ps.forEach((w, i) => {
    const a = seg(tr, g.t0 + i * 0.1, 0.7), b = seg(tr, g.t1 + i * 0.06, 0.4, 'power3.in');
    w.style.transform = `translateY(${((1 - a) - b) * (g.lh + 14)}px)`;
  }));

  // ---- tela final
  sobe(fLogo, seg(t, 35.9, 0.7), 175);
  sobe(fNome, seg(t, 36.05, 0.7), 250);
  sobe(fSub, seg(t, 36.25, 0.7), 112);
  const ap2 = seg(t, 38.98, 0.08, 'power2.out') - seg(t, 39.06, 0.4);
  fBot.style.transform = `translateY(${(1 - seg(t, 36.5, 0.7)) * 160}px) scale(${1 - 0.05 * ap2})`;
  fFio.style.transform = `scaleX(${seg(t, 36.7, 1.1, 'power3.inOut')})`;
  fim.style.transform = `translateY(${-34 * seg(tr, CUE.fimCta, DUR - CUE.fimCta + 0.3, 'none')}px)`;

  // ---- cursor
  const FORA = [1160, 1980];
  let x = FORA[0], y = FORA[1];
  const rb = bLigar.getBoundingClientRect(), b1 = [rb.left + rb.width * 0.5, rb.top + rb.height * 0.6];
  const ra = ana.c.getBoundingClientRect(), b2 = [ra.left + ra.width * 0.5, ra.top + ra.height * 0.45];
  const rf = fBot.getBoundingClientRect(), b3 = [rf.left + rf.width * 0.58, rf.top + rf.height * 0.6];
  const arco = (de, para, p, ax, ay) => [mix(de[0], para[0], p) - Math.sin(Math.PI * p) * ax, mix(de[1], para[1], p) + Math.sin(Math.PI * p) * ay];
  if (t >= 15.9 && t < 19) {
    [x, y] = arco(FORA, b1, seg(t, 15.9, 0.95, 'power3.inOut'), 90, 60);
    if (t >= 17.5) [x, y] = arco(b1, [1180, 2000], seg(t, 17.5, 0.6, 'power2.in'), 0, 0);
  } else if (t >= 26.85 && t < 31) {
    [x, y] = arco(FORA, b2, seg(t, 26.85, 1.1, 'power3.inOut'), 120, 50);
    if (t >= 29.6) [x, y] = arco(b2, [1180, 2000], seg(t, 29.6, 0.6, 'power2.in'), 0, 0);
  } else if (t >= 37.6) {
    [x, y] = arco(FORA, b3, seg(t, 37.6, 1.25, 'power3.inOut'), 110, 60);
  }
  const clq = Math.max(seg(t, 16.84, 0.07, 'power2.out') - seg(t, 16.91, 0.3),
    seg(t, 27.94, 0.07, 'power2.out') - seg(t, 28.01, 0.15) * 0.4 - seg(t, 29.1, 0.3) * 0.6,
    seg(t, 38.94, 0.07, 'power2.out') - seg(t, 39.01, 0.3));
  cursor.style.transformOrigin = '5px 4px';
  cursor.style.transform = `translate(${x - 5}px, ${y - 4}px) scale(${1 - 0.14 * clq})`;
  anel.style.opacity = 0;
  [[16.9, b1], [28.0, b2], [39.0, b3]].forEach(([tc, pnt]) => {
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


// ---------------------------------------------------------------- tempo: a voz manda. warp leva o tempo real ao tempo das cenas.
function warp(t) {
  for (let i = 1; i < WARP.length; i++) { const [a0, b0] = WARP[i - 1], [a1, b1] = WARP[i]; if (t <= a1) return b0 + (b1 - b0) * Math.max(0, (t - a0) / (a1 - a0)); }
  return WARP[WARP.length - 1][1];
}
const TAGT = { 4: CUE.naofoi + 0.35, 6: CUE.naofoi + 0.7, 7: CUE.naofoi + 1.05, 0: CUE.orcamento, 2: CUE.retorno, 11: CUE.retorno + 0.25, 9: CUE.esperando };

// ---------------------------------------------------------------- abertura: o Marcos (px da tela)
const ab = el(document.getElementById('root'), '', { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px' });
document.getElementById('root').insertBefore(ab, document.getElementById('legenda'));
const abAvM = el(ab, 'mascara', { left: px(72), top: px(470), width: px(300), height: px(300) });
const abAv = el(abAvM, 'ini', { left: px(10), top: px(10), width: px(260), height: px(260), fontSize: '124px', lineHeight: '252px', color: 'var(--texto)', border: '4px solid var(--roxo)' }, 'M');
const abSelo = el(ab, 'selo', { left: px(262), top: px(478), width: px(84), height: px(84), fontSize: '38px', lineHeight: '84px' });
const abNome = el(el(ab, 'mascara', { left: px(60), top: px(800), width: px(1000), height: px(210) }), 'mpal', { left: px(10), fontSize: '176px', lineHeight: '200px', fontWeight: 700, letterSpacing: '-0.045em' }, 'Marcos');
const abSub = el(el(ab, 'mascara', { left: px(72), top: px(1000), width: px(1000), height: px(80) }), 'mpal', { fontSize: '50px', lineHeight: '70px', fontWeight: 600, color: 'var(--apagado)', letterSpacing: '-0.02em' }, 'dono de um pequeno negócio');
const NOTIF = [['Juliana', 'Ainda tem horário hoje?'], ['Carlos', 'Vocês atendem no sábado?'], ['Ana', 'Qual o valor do pacote?']];
const abNot = NOTIF.map(([n, m], i) => el(ab, 'aviso', { left: px(72 + i * 24), top: px(1120 + i * 104), width: px(820), height: px(88), borderRadius: '20px' },
  `<div style="position:absolute;left:26px;top:30px;width:28px;height:28px;border-radius:50%;background:var(--roxo)"></div><div style="position:absolute;left:74px;top:20px;font-size:32px;font-weight:600;white-space:nowrap;letter-spacing:-0.02em">${n}<span style="color:var(--apagado);font-weight:500">: ${m}</span></div>`));
function abertura(t) {
  ab.style.display = t < 5.6 ? 'block' : 'none';
  if (t >= 5.6) return;
  const sai = seg(t, 4.65, 0.55, 'power3.in');
  ab.style.transform = `translateY(${-sai * 420}px)`; ab.style.opacity = 1 - seg(t, 4.85, 0.35, 'power2.in');
  sobe(abAv, seg(t, 0.15, 0.8), 300);
  sobe(abNome, seg(t, 0.35, 0.8), 210);
  sobe(abSub, seg(t, 1.6, 0.7), 80);
  const w = CUE.whats - 0.35;
  abNot.forEach((n, i) => { const a = seg(t, w + i * 0.38, 0.6); n.style.transform = `translateX(${(1 - a) * 1100}px)`; n.style.opacity = t < w + i * 0.38 ? 0 : 1; });
  const sa = seg(t, w, 0.35, 'power2.out');
  abSelo.style.opacity = sa; abSelo.style.transform = `scale(${0.8 + 0.2 * sa})`;
  abSelo.textContent = 1 + Math.floor(Math.min(1, Math.max(0, (t - w) / 1.3)) * 11);
  abAv.style.transform += ` scale(${1 + 0.03 * Math.sin(Math.max(0, t - 0.95) * 1.2)})`;
}

// ---------------------------------------------------------------- virada: "conheceu o Zeltrio" (px da tela)
const pv = el(document.getElementById('root'), '', { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px' });
document.getElementById('root').insertBefore(pv, document.getElementById('legenda'));
const pvLogo = el(el(pv, 'mascara', { left: px(72), top: px(600), width: px(230), height: px(230) }), '', { position: 'absolute', left: 0, top: 0 }, LOGO(210));
const pvNome = el(el(pv, 'mascara', { left: px(60), top: px(850), width: px(1000), height: px(270) }), 'mpal', { left: px(8), fontSize: '232px', lineHeight: '262px', fontWeight: 700, letterSpacing: '-0.045em' }, 'Zeltrio');
const pvFio = el(pv, 'hl', { left: px(72), top: px(1150), width: px(936), transformOrigin: '0 50%', background: 'var(--roxo)', height: '4px' });
function pivo(t) {
  const t0 = CUE.zeltrio1 - 0.3, t1 = CUE.agora - 0.45;
  pv.style.display = t > t0 && t < t1 + 0.6 ? 'block' : 'none';
  if (pv.style.display === 'none') return;
  const sai = seg(t, t1, 0.5, 'power3.in');
  sobe(pvLogo, seg(t, t0, 0.7), 230);
  sobe(pvNome, seg(t, t0 + 0.12, 0.7), 270);
  pvFio.style.transform = `scaleX(${seg(t, t0 + 0.3, 0.8, 'power3.inOut')})`;
  pv.style.transform = `translateY(${-sai * 500 - 10 * seg(t, t0, 1.6, 'sine.out')}px)`;
}

// ---------------------------------------------------------------- relógio
const rel = { t: 0 };
const tl = gsap.timeline({ paused: true });
const tudo = tt => { render(warp(tt), tt); legendas(tt); abertura(99); pivo(tt); if (window.HIST_OK) historia(tt); };
tl.to(rel, { t: DUR, duration: DUR, ease: 'none', onUpdate: () => tudo(rel.t) }, 0);
window.__timelines = window.__timelines || {}; window.__timelines.main = tl;
tudo(0);
window.addEventListener('load', () => tudo(tl.time()));
document.fonts.ready.then(() => tudo(tl.time()));
