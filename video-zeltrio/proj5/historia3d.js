// A história do Marcos em 3D (Three.js). Personagens fictícios, montados em código.
// Usa seg, mix, brl e CUE (motor.js / legendas.js). Tudo a partir do tempo real t: mesmo t, mesma imagem.
import * as THREE from './three.module.min.js';

const V = CUE;
const root = document.getElementById('root');
const cv = document.createElement('canvas');
cv.width = 1080; cv.height = 1920;
Object.assign(cv.style, { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px' });
root.insertBefore(cv, document.getElementById('nuvemPalco'));
const ov = document.createElement('div');
Object.assign(ov.style, { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px', pointerEvents: 'none', fontFamily: "'Inter', sans-serif" });
root.insertBefore(ov, document.getElementById('nuvemPalco'));

const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(1080, 1920, false);
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.3;

const cena = new THREE.Scene();
cena.background = new THREE.Color('#0A0E1A');
cena.fog = new THREE.Fog('#0A0E1A', 7, 16);
const cam = new THREE.PerspectiveCamera(34, 1080 / 1920, 0.1, 60);

// ---------------------------------------------------------------- materiais
const mat = (c, r = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...extra });
const M = {
  pele: mat('#D69A72', 0.55), pele2: mat('#9A6444', 0.55), cabelo: mat('#2B1D16', 0.8), cabelo2: mat('#4A2B1E', 0.75),
  roxo: mat('#5B4BF5', 0.6), roxoClaro: mat('#8176FF', 0.5), camisaAna: mat('#3E5C8A', 0.75), calca: mat('#1F2537', 0.8), sapato: mat('#141824', 0.6),
  branco: mat('#F4F6FB', 0.25), pupila: mat('#141018', 0.2), boca: mat('#6B2328', 0.6), labio: mat('#7A2E2E', 0.5),
  parede: mat('#1A2440', 0.95), parede2: mat('#1C2238', 0.95), piso: mat('#121A2E', 0.85), movel: mat('#2A3557', 0.7), movel2: mat('#33416A', 0.65),
  madeira: mat('#4A3426', 0.7), prateleira: mat('#3A4670', 0.6), claro: mat('#C9CFDD', 0.5), metal: mat('#9AA3B8', 0.35, { metalness: 0.6 }),
  vidro: mat('#0B1124', 0.2), lua: new THREE.MeshBasicMaterial({ color: '#E8ECF6' }), escuro: mat('#0D1120', 0.4),
};
const sombra = (o) => { o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const caixa = (w, h, d, m, r) => { const g = new THREE.BoxGeometry(w, h, d, 1, 1, 1); return new THREE.Mesh(g, m); };
const capsula = (r, l, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 8, 20), m);
const esfera = (r, m, ws = 40) => new THREE.Mesh(new THREE.SphereGeometry(r, ws, Math.round(ws * 0.75)), m);

// texturas desenhadas em canvas
function texCanvas(w, h, desenha) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  const redesenha = () => { desenha(c.getContext('2d'), w, h); tx.needsUpdate = true; };
  redesenha(); document.fonts.ready.then(redesenha);
  return tx;
}
const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
function logoCanvas(x, cx, cy, s) {
  x.fillStyle = '#5B4BF5'; rr(x, cx - s / 2, cy - s / 2, s, s, s * 0.28);
  x.fillStyle = '#fff'; x.beginPath(); const u = s / 32, o = [cx - 16 * u, cy - 16 * u];
  x.moveTo(o[0] + 9 * u, o[1] + 9.5 * u); x.lineTo(o[0] + 23 * u, o[1] + 9.5 * u); x.quadraticCurveTo(o[0] + 25 * u, o[1] + 9.5 * u, o[0] + 25 * u, o[1] + 11.5 * u);
  x.lineTo(o[0] + 25 * u, o[1] + 19.5 * u); x.quadraticCurveTo(o[0] + 25 * u, o[1] + 21.5 * u, o[0] + 23 * u, o[1] + 21.5 * u); x.lineTo(o[0] + 14.8 * u, o[1] + 21.5 * u);
  x.lineTo(o[0] + 10 * u, o[1] + 25 * u); x.lineTo(o[0] + 10 * u, o[1] + 21.5 * u); x.lineTo(o[0] + 9 * u, o[1] + 21.5 * u); x.quadraticCurveTo(o[0] + 7 * u, o[1] + 21.5 * u, o[0] + 7 * u, o[1] + 19.5 * u);
  x.lineTo(o[0] + 7 * u, o[1] + 11.5 * u); x.quadraticCurveTo(o[0] + 7 * u, o[1] + 9.5 * u, o[0] + 9 * u, o[1] + 9.5 * u); x.fill();
  x.strokeStyle = '#5B4BF5'; x.lineWidth = 2 * u; x.lineCap = 'round'; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(o[0] + 12.2 * u, o[1] + 13.2 * u); x.lineTo(o[0] + 19.8 * u, o[1] + 13.2 * u); x.lineTo(o[0] + 12.2 * u, o[1] + 18.8 * u); x.lineTo(o[0] + 19.8 * u, o[1] + 18.8 * u); x.stroke();
}
const telaChat = texCanvas(256, 512, (x, w, h) => {
  x.fillStyle = '#121929'; x.fillRect(0, 0, w, h);
  [[20, 60, 150, '#2A3557'], [86, 140, 150, '#8176FF'], [20, 220, 120, '#2A3557'], [20, 290, 170, '#2A3557'], [96, 370, 140, '#8176FF']].forEach(([a, b, c, d]) => { x.fillStyle = d; rr(x, a, b, c, 56, 22); });
});
const telaLogo = texCanvas(256, 512, (x, w, h) => {
  x.fillStyle = '#1B1850'; x.fillRect(0, 0, w, h); logoCanvas(x, 128, 230, 130);
  x.fillStyle = '#E8ECF6'; x.font = '700 40px Inter'; x.textAlign = 'center'; x.fillText('Zeltrio', 128, 360);
});
const placaTex = texCanvas(1024, 280, (x, w, h) => {
  x.fillStyle = '#2A3557'; rr(x, 0, 0, w, h, 60); x.strokeStyle = '#8176FF'; x.lineWidth = 14; x.beginPath(); x.roundRect(10, 10, w - 20, h - 20, 52); x.stroke();
  x.fillStyle = '#E8ECF6'; x.font = '700 118px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Loja do Marcos', w / 2, h / 2 + 6);
});
const portaTex = texCanvas(800, 220, (x, w, h) => {
  x.fillStyle = '#3A4670'; rr(x, 0, 0, w, h, 40); x.fillStyle = '#E8ECF6'; x.font = '700 104px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Concorrente', w / 2, h / 2 + 4);
});

// ---------------------------------------------------------------- personagem 3D
// origem nos pés. ~1,8 m. Juntas: quadril, coluna, pescoço/cabeça, ombros, cotovelos, coxas, joelhos.
function personagem(o) {
  const raiz = new THREE.Group();
  const quadril = new THREE.Group(); quadril.position.y = 0.9; raiz.add(quadril);
  const perna = s => {
    const coxa = new THREE.Group(); coxa.position.set(s * 0.12, 0, 0); quadril.add(coxa);
    const c1 = capsula(0.085, 0.32, M.calca); c1.position.y = -0.2; coxa.add(c1);
    const joelho = new THREE.Group(); joelho.position.y = -0.42; coxa.add(joelho);
    const c2 = capsula(0.075, 0.3, M.calca); c2.position.y = -0.19; joelho.add(c2);
    const pe = caixa(0.13, 0.08, 0.26, M.sapato); pe.position.set(0, -0.42, 0.05); joelho.add(pe);
    return { coxa, joelho };
  };
  const pE = perna(-1), pD = perna(1);
  const coluna = new THREE.Group(); quadril.add(coluna);
  const tronco = capsula(0.25, 0.36, o.camisa); tronco.scale.set(1.12, 1, 0.78); tronco.position.y = 0.33; coluna.add(tronco);
  if (o.gola) { const g = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 10, 24), o.gola); g.rotation.x = Math.PI / 2; g.position.y = 0.66; coluna.add(g); }
  const pescoco = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.14, 20), o.pele); pescoco.position.y = 0.7; coluna.add(pescoco);
  const cab = new THREE.Group(); cab.position.y = 0.95; coluna.add(cab);
  const cranio = esfera(0.25, o.pele, 56); cranio.scale.set(1, 1.1, 0.98); cab.add(cranio);
  [-1, 1].forEach(s => { const e = esfera(0.055, o.pele); e.scale.set(0.6, 1, 0.8); e.position.set(s * 0.245, 0.0, -0.02); cab.add(e); });
  const nariz = esfera(0.042, o.pele); nariz.scale.set(1, 1, 1.15); nariz.position.set(0, -0.03, 0.245); cab.add(nariz);
  // olhos
  const olhos = [-1, 1].map(s => {
    const g = new THREE.Group(); g.position.set(s * 0.088, 0.035, 0.205); cab.add(g);
    const b = esfera(0.052, M.branco, 32); b.scale.set(1, 1.15, 0.6); g.add(b);
    const pu = esfera(0.03, M.pupila, 24); pu.scale.set(1, 1.1, 0.5); pu.position.z = 0.026; g.add(pu);
    const br = esfera(0.009, M.branco, 12); br.position.set(0.01, 0.014, 0.04); g.add(br);
    return { g, pu, br };
  });
  const sobr = [-1, 1].map(s => { const b = capsula(0.014, 0.06, o.corCabelo); b.rotation.z = Math.PI / 2; b.position.set(s * 0.09, 0.12, 0.225); cab.add(b); return b; });
  // boca: arco (sorriso/tristeza) + abertura
  const arco = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.011, 10, 28, Math.PI), M.labio);
  arco.position.set(0, -0.105, 0.225); cab.add(arco);
  const aberta = new THREE.Mesh(new THREE.CircleGeometry(0.045, 28), M.boca); aberta.position.set(0, -0.115, 0.236); cab.add(aberta);
  // cabelo
  if (o.cabeloLongo) {
    const topo = new THREE.Mesh(new THREE.SphereGeometry(0.268, 48, 36, 0, Math.PI * 2, 0, 1.35), o.corCabelo); topo.scale.set(1.02, 1.12, 1.02); topo.rotation.x = -0.25; topo.position.y = 0.02; cab.add(topo);
    const tras = capsula(0.2, 0.3, o.corCabelo); tras.scale.set(1.15, 1, 0.6); tras.position.set(0, -0.2, -0.12); cab.add(tras);
    const franja = new THREE.Mesh(new THREE.SphereGeometry(0.265, 40, 20, 0.6, 1.9, 0.35, 0.55), o.corCabelo); franja.position.set(0, 0.03, 0.01); cab.add(franja);
    [-1, 1].forEach(s => { const lado = capsula(0.07, 0.3, o.corCabelo); lado.position.set(s * 0.22, -0.12, 0.02); cab.add(lado); const br = esfera(0.022, M.roxoClaro); br.position.set(s * 0.25, -0.07, 0.05); cab.add(br); });
  } else {
    const topo = new THREE.Mesh(new THREE.SphereGeometry(0.262, 48, 36, 0, Math.PI * 2, 0, 1.15), o.corCabelo); topo.scale.set(1.02, 1.12, 1.03); topo.rotation.x = -0.32; topo.position.y = 0.03; cab.add(topo);
    if (o.barba) {
      const barba = new THREE.Mesh(new THREE.SphereGeometry(0.255, 48, 24, 0.35, Math.PI - 0.7, 2.1, 0.75), mat('#3A2A22', 0.9)); barba.scale.set(1, 1.1, 0.99); cab.add(barba);
      const bigode = capsula(0.018, 0.07, o.corCabelo); bigode.rotation.z = Math.PI / 2; bigode.position.set(0, -0.072, 0.238); cab.add(bigode);
    }
  }
  // braços
  const braco = s => {
    const ombro = new THREE.Group(); ombro.position.set(s * 0.29, 0.56, 0); coluna.add(ombro);
    const b1 = capsula(0.07, 0.24, o.camisa); b1.position.y = -0.15; ombro.add(b1);
    const cot = new THREE.Group(); cot.position.y = -0.31; ombro.add(cot);
    const b2 = capsula(0.058, 0.22, o.pele); b2.position.y = -0.14; cot.add(b2);
    const mao = new THREE.Group(); mao.position.y = -0.3; cot.add(mao);
    const m = esfera(0.065, o.pele); m.scale.set(0.9, 1.1, 0.7); mao.add(m);
    return { ombro, cot, mao };
  };
  const bE = braco(-1), bD = braco(1);
  // celular na mão direita do personagem (lado esquerdo da tela = s -1? usamos bD = +x)
  const cel = new THREE.Group(); bD.mao.add(cel);
  const corpoCel = caixa(0.085, 0.17, 0.014, M.escuro); cel.add(corpoCel);
  const telaMat = new THREE.MeshBasicMaterial({ map: telaChat, toneMapped: false });
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(0.074, 0.155), telaMat); tela.position.z = 0.0075; cel.add(tela);
  cel.position.set(0, -0.06, 0.05); cel.rotation.x = -0.3; cel.scale.setScalar(1.6);
  // xícara na mão esquerda
  const xic = new THREE.Group(); bE.mao.add(xic);
  const cop = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.11, 24), M.claro); xic.add(cop);
  const faixa = new THREE.Mesh(new THREE.CylinderGeometry(0.051, 0.051, 0.025, 24), M.roxo); faixa.position.y = 0.04; xic.add(faixa);
  const alca = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.009, 8, 16), M.claro); alca.position.set(0.055, 0, 0); xic.add(alca);
  xic.position.set(0, -0.06, 0.06); xic.visible = false;
  sombra(raiz);
  [tela].forEach(m => { m.castShadow = false; });

  // p: x,y,z, giro (y), inclina (z), curva (x da coluna), cabX/cabY/cabZ, braço: [ombroX, ombroZ, cotoveloX], pernas: [coxaE, joelhoE, coxaD, joelhoD],
  //    sorriso -1..1, abre 0..1, sobr -1..1, preocupa 0..1, pisca 0..1, olhar [x,y]
  function pose(p) {
    raiz.position.set(p.x || 0, p.y || 0, p.z || 0); raiz.rotation.y = p.giro || 0; raiz.rotation.z = p.inclina || 0;
    quadril.position.y = 0.9 + (p.desce || 0);
    coluna.rotation.x = p.curva || 0; coluna.rotation.z = p.colZ || 0;
    cab.rotation.set(p.cabX || 0, p.cabY || 0, p.cabZ || 0);
    const be = p.bE || [0, 0.12, 0], bd = p.bD || [0, -0.12, 0];
    bE.ombro.rotation.set(be[0], 0, -Math.abs(be[1]) * 1 * -1 * -1 * (be[1] < 0 ? -1 : 1)); bE.ombro.rotation.z = -be[1]; bE.cot.rotation.x = be[2]; bE.cot.rotation.z = be[3] || 0;
    bD.ombro.rotation.set(bd[0], 0, -bd[1]); bD.cot.rotation.x = bd[2]; bD.cot.rotation.z = bd[3] || 0;
    const pr = p.pernas || [0, 0, 0, 0];
    pE.coxa.rotation.x = pr[0]; pE.joelho.rotation.x = pr[1]; pD.coxa.rotation.x = pr[2]; pD.joelho.rotation.x = pr[3];
    const pis = Math.max(0.06, 1 - (p.pisca || 0));
    olhos.forEach(e => { e.g.scale.y = pis; const ol = p.olhar || [0, 0]; e.pu.position.x = ol[0] * 0.016; e.pu.position.y = ol[1] * 0.016; e.br.position.x = 0.01 + ol[0] * 0.016; e.br.position.y = 0.014 + ol[1] * 0.016; });
    const sb = p.sobr || 0, pc = p.preocupa || 0;
    sobr.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = 0.12 + 0.03 * sb - 0.006 * pc; b.rotation.z = Math.PI / 2 + s * (0.45 * pc - 0.25 * Math.max(0, -sb)); });
    const sm = p.sorriso || 0, ab = p.abre || 0;
    arco.rotation.z = sm >= 0 ? Math.PI : 0;
    arco.scale.set(1 + 0.15 * Math.abs(sm), Math.max(0.12, Math.abs(sm)) * 0.9, 1);
    arco.position.y = -0.105 + (sm >= 0 ? 0.012 : -0.022) * Math.abs(sm);
    aberta.scale.set(0.9 + 0.2 * ab, Math.max(0.001, ab) * 0.9, 1); aberta.visible = ab > 0.03;
    cel.visible = p.cel !== false; xic.visible = !!p.xicara;
    if (p.celRot) cel.rotation.set(p.celRot[0], p.celRot[1], p.celRot[2]);
    telaMat.map = p.logo ? telaLogo : telaChat;
  }
  return { raiz, pose, cab, cel, tela, bD, bE };
}

// ---------------------------------------------------------------- cenários
const loja = new THREE.Group(); cena.add(loja);
{
  const par = caixa(9, 5.2, 0.2, M.parede); par.position.set(0, 2.4, -1.7); loja.add(par);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), M.piso); piso.rotation.x = -Math.PI / 2; loja.add(piso);
  [1.55, 2.2].forEach(y => { const pr = caixa(4.6, 0.05, 0.36, M.prateleira); pr.position.set(0, y, -1.42); loja.add(pr); });
  const cores = [M.movel, M.movel2, M.roxo, M.claro, M.madeira];
  const itens = [[-2.0, 1.55, 0.3, 0.42, 0], [-1.6, 1.55, 0.26, 0.3, 1], [-1.25, 1.55, 0.22, 0.5, 2], [-0.85, 1.55, 0.34, 0.26, 3], [0.9, 1.55, 0.3, 0.38, 2], [1.3, 1.55, 0.24, 0.48, 0], [1.7, 1.55, 0.32, 0.3, 4], [2.05, 1.55, 0.22, 0.36, 1],
    [-1.9, 2.2, 0.36, 0.3, 4], [-1.45, 2.2, 0.24, 0.42, 0], [-1.1, 2.2, 0.28, 0.28, 2], [1.0, 2.2, 0.3, 0.44, 1], [1.4, 2.2, 0.26, 0.3, 3], [1.85, 2.2, 0.34, 0.38, 0]];
  itens.forEach(([x, y, w, h, c]) => { const b = caixa(w, h, 0.26, cores[c]); b.position.set(x, y + h / 2 + 0.025, -1.42); loja.add(b); });
  const balcao = caixa(4.8, 1.05, 0.75, M.movel); balcao.position.set(0, 0.525, 0.62); loja.add(balcao);
  const tampo = caixa(4.9, 0.06, 0.85, M.movel2); tampo.position.set(0, 1.08, 0.62); loja.add(tampo);
  const frente = caixa(4.8, 0.05, 0.02, M.roxo); frente.position.set(0, 0.85, 1.0); loja.add(frente);
  sombra(loja);
}
const placa = new THREE.Group(); loja.add(placa);
{
  const p = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.41, 0.05), [M.movel, M.movel, M.movel, M.movel, new THREE.MeshStandardMaterial({ map: placaTex, roughness: 0.6 }), M.movel]);
  placa.add(p); sombra(placa);
  [-0.5, 0.5].forEach(x => { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.6), M.metal); f.position.set(x, 0.5, 0); placa.add(f); });
}
const janela = new THREE.Group(); loja.add(janela);
{
  const moldura = caixa(1.0, 1.1, 0.06, M.movel2); janela.add(moldura);
  const vidro = caixa(0.86, 0.96, 0.02, new THREE.MeshBasicMaterial({ color: '#070B18' })); vidro.position.z = 0.03; janela.add(vidro);
  const lua = esfera(0.12, M.lua, 32); lua.position.set(0.18, 0.22, 0.05); janela.add(lua);
  const corte = esfera(0.11, new THREE.MeshBasicMaterial({ color: '#070B18' }), 32); corte.position.set(0.235, 0.26, 0.06); janela.add(corte);
  [[-0.3, 0.3], [-0.15, -0.2], [0.25, -0.3], [-0.32, -0.05]].forEach(([x, y]) => { const e = esfera(0.012, M.lua, 8); e.position.set(x, y, 0.05); janela.add(e); });
  janela.position.set(0.72, 2.3, -1.58); janela.scale.setScalar(0.75); janela.visible = false;
}
const marcos = personagem({ pele: M.pele, camisa: M.roxo, corCabelo: M.cabelo, barba: true, gola: M.roxoClaro });
cena.add(marcos.raiz);

const sala = new THREE.Group(); cena.add(sala);
{
  const par = caixa(10, 5.2, 0.2, M.parede2); par.position.set(1, 2.4, -1.7); sala.add(par);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), M.madeira); piso.rotation.x = -Math.PI / 2; sala.add(piso);
  const assento = caixa(2.0, 0.42, 0.8, M.movel); assento.position.set(-0.9, 0.3, -1.1); sala.add(assento);
  const encosto = caixa(2.0, 0.7, 0.25, M.movel); encosto.position.set(-0.9, 0.75, -1.45); sala.add(encosto);
  [-1.95, 0.15].forEach(x => { const b = caixa(0.25, 0.6, 0.8, M.movel2); b.position.set(x, 0.45, -1.1); sala.add(b); });
  const vaso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.34, 24), M.claro); vaso.position.set(0.75, 0.17, -1.3); sala.add(vaso);
  [[0, 0.55, 0.2], [-0.12, 0.45, 0.15], [0.12, 0.5, 0.16], [0.02, 0.7, 0.13]].forEach(([x, y, r]) => { const f = esfera(r, mat('#2F6B55', 0.8)); f.position.set(0.75 + x, y, -1.3); sala.add(f); });
  sombra(sala);
}
const relogio = new THREE.Group(); sala.add(relogio);
const ponteiros = {};
{
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 48), M.claro); face.rotation.x = Math.PI / 2; relogio.add(face);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.03, 12, 48), M.movel2); relogio.add(aro);
  for (let i = 0; i < 12; i++) { const m = caixa(0.02, i % 3 ? 0.04 : 0.07, 0.01, M.escuro); const a = i * Math.PI / 6; m.position.set(Math.sin(a) * 0.28, Math.cos(a) * 0.28, 0.03); m.rotation.z = -a; relogio.add(m); }
  const h = new THREE.Group(); const hm = caixa(0.03, 0.17, 0.012, M.escuro); hm.position.y = 0.07; h.add(hm); h.position.z = 0.04; relogio.add(h);
  const mi = new THREE.Group(); const mm = caixa(0.02, 0.25, 0.012, M.roxo); mm.position.y = 0.11; mi.add(mm); mi.position.z = 0.05; relogio.add(mi);
  ponteiros.h = h; ponteiros.m = mi;
  relogio.position.set(0.6, 2.2, -1.58); sombra(relogio);
}
const porta = new THREE.Group(); sala.add(porta);
{
  const batente = caixa(1.15, 2.3, 0.12, M.movel2); batente.position.y = 1.15; porta.add(batente);
  const folha = caixa(0.95, 2.15, 0.06, M.madeira); folha.position.set(0, 1.08, 0.05); porta.add(folha);
  const mac = esfera(0.04, M.metal); mac.position.set(0.36, 1.05, 0.1); porta.add(mac);
  const p = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.34, 0.04), [M.movel2, M.movel2, M.movel2, M.movel2, new THREE.MeshStandardMaterial({ map: portaTex, roughness: 0.6 }), M.movel2]);
  p.position.set(0, 2.55, 0.05); porta.add(p);
  porta.position.set(2.6, 0, -1.55); sombra(porta);
}
const ana = personagem({ pele: M.pele2, camisa: M.camisaAna, corCabelo: M.cabelo2, cabeloLongo: true, gola: M.claro });
cena.add(ana.raiz);

// ---------------------------------------------------------------- luzes
const hemi = new THREE.HemisphereLight('#B4C0FF', '#2A1E2E', 1.15); cena.add(hemi);
const chave = new THREE.DirectionalLight('#FFE3C8', 3.0); chave.position.set(2.6, 4.2, 3.6); chave.castShadow = true;
chave.shadow.mapSize.set(2048, 2048); chave.shadow.camera.left = -4; chave.shadow.camera.right = 4; chave.shadow.camera.top = 4; chave.shadow.camera.bottom = -2; chave.shadow.bias = -0.0004; chave.shadow.radius = 4;
cena.add(chave);
const contra = new THREE.DirectionalLight('#8176FF', 1.6); contra.position.set(-2.5, 3, -2); cena.add(contra);
const luzCel = new THREE.PointLight('#8F84FF', 0, 2.2, 1.5); cena.add(luzCel);
const lampada = new THREE.PointLight('#FFC98A', 6, 6, 1.6); lampada.position.set(-0.3, 3.1, 1.2); cena.add(lampada);

// ---------------------------------------------------------------- sobreposições 2D (balões e gráfico)
const div = (css, html) => { const d = document.createElement('div'); Object.assign(d.style, { position: 'absolute', ...css }); if (html != null) d.innerHTML = html; ov.appendChild(d); return d; };
const balao = (txt, fundo, cor, tam) => div({ left: 0, top: 0, padding: `${tam * 0.42}px ${tam * 0.62}px`, borderRadius: `${tam * 0.75}px`, background: fundo, color: cor, fontSize: tam + 'px', fontWeight: 600, whiteSpace: 'nowrap', letterSpacing: '-0.01em', boxShadow: '0 18px 40px rgba(0,0,0,0.35)', transformOrigin: '20% 100%' }, txt);
const NOTIFS = [['Oi?', -330, -260], ['Qual o valor?', 120, -330], ['Tem entrega?', -420, -120], ['Alô??', 230, -160], ['Ainda tem?', 140, 20], ['Responde!', -440, 60],
  ['Quanto custa?', 60, 170], ['Oi, tudo bem?', -470, 230], ['???', 330, 90], ['Faz desconto?', -200, -420], ['Tá aí?', 260, -460], ['Moço??', -60, 300]];
const notifs = NOTIFS.map(([txt, dx, dy]) => ({ e: balao(txt, '#E8ECF6', '#0A0E1A', 34), dx, dy }));
notifs.forEach(n => n.e.insertAdjacentHTML('beforeend', '<span style="position:absolute;right:-6px;top:-6px;width:24px;height:24px;border-radius:50%;background:#8176FF"></span>'));
const anaB = [balao('Qual o preço?', '#E8ECF6', '#0A0E1A', 38), balao('Oi??', '#E8ECF6', '#0A0E1A', 38)];
const semResp = div({ left: 0, top: 0, color: '#93A0BB', fontSize: '28px', fontWeight: 600, whiteSpace: 'nowrap' }, 'sem resposta');
const hora = div({ left: 0, top: 0, color: '#E8ECF6', fontSize: '46px', fontWeight: 700, whiteSpace: 'nowrap', transform: 'translateX(-50%)' }, '14:00');
const felizes = [balao('Comprei!', '#8176FF', '#fff', 32), balao('Amei o atendimento!', '#8176FF', '#fff', 32), balao('Chegou rapidinho!', '#8176FF', '#fff', 32)];
const FEL_POS = [[70, 640], [70, 1120], [520, 1180]];
const graf = div({ left: '600px', top: '560px', width: '430px', height: '470px', borderRadius: '28px', background: 'rgba(23,32,54,0.94)', border: '1px solid #25304A', boxShadow: '0 30px 80px rgba(0,0,0,0.5)', overflow: 'hidden' });
graf.innerHTML = `<div style="position:absolute;left:28px;top:24px;font-size:27px;font-weight:600;color:#93A0BB">Vendas do mês</div><div class="gnum" style="position:absolute;left:28px;top:62px;font-size:62px;font-weight:700;letter-spacing:-0.04em;color:#E8ECF6">R$ 0</div>
<svg width="430" height="470" style="position:absolute;left:0;top:0">${[40, 60, 52, 90, 130, 190, 260].map((h, i) => `<rect class="gb" data-h="${h}" x="${34 + i * 54}" y="${440 - h}" width="36" height="${h}" rx="8" fill="${i === 6 ? '#8176FF' : '#2A3557'}"/>`).join('')}
<path class="gs" d="M40 400 L150 360 L230 330 L310 250 L395 150" fill="none" stroke="#8176FF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
<path class="gp" d="M0 -22 L22 0 L0 22" fill="none" stroke="#8176FF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const gNum = graf.querySelector('.gnum'), gBar = [...graf.querySelectorAll('.gb')], gSeta = graf.querySelector('.gs'), gPonta = graf.querySelector('.gp');
const corte = div({ left: 0, top: 0, width: '6px', height: '1920px', background: '#E8ECF6' });

const v3 = new THREE.Vector3();
function tela(obj, dy = 0) { obj.updateWorldMatrix(true, false); v3.setFromMatrixPosition(obj.matrixWorld); v3.y += dy; v3.project(cam); return [(v3.x + 1) / 2 * 1080, (1 - v3.y) / 2 * 1920]; }
const pisc = (t, lista) => lista.reduce((m, b) => Math.max(m, 1 - Math.min(1, Math.abs(t - b) / 0.08)), 0);
const esconde = () => { [...notifs.map(n => n.e), ...anaB, semResp, hora, ...felizes, graf, corte].forEach(e => e.style.display = 'none'); };
function mostra(e, a, x, y, extra) { e.style.display = a > 0.001 ? 'block' : 'none'; e.style.opacity = Math.min(1, a * 4); e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.transform = extra || ''; }

// câmera com ponto de vista e alvo
function olha(px_, py, pz, tx, ty, tz) { cam.position.set(px_, py, pz); cam.lookAt(tx, ty, tz); }

// ---------------------------------------------------------------- o quadro
function historia(t) {
  const lojaA = t < 10.6, anaOn = t > 10.0 && t < 18.7, noite = t > 18.0 && t < V.agora, res = t > V.resultado - 0.5 && t < V.fimCta + 0.5;
  const ativo = lojaA || anaOn || noite || res;
  cv.style.display = ativo ? 'block' : 'none'; ov.style.display = ativo ? 'block' : 'none';
  esconde();
  if (!ativo) return;
  // qual cena desenhar (nas cortinas, a nova entra por cima com clip)
  let cenaAtual = lojaA ? 'loja' : anaOn ? 'sala' : noite ? 'noite' : 'res';
  if (t > 10.0 && t < 10.6) cenaAtual = 'sala';
  if (t > 18.0 && t < 18.7) cenaAtual = 'noite';
  const cortina = (t0) => { const p = seg(t, t0, 0.65, 'power3.inOut'); const x = 1080 * (1 - p); cv.style.clipPath = p >= 1 ? 'none' : `inset(0 0 0 ${x}px)`; ov.style.clipPath = cv.style.clipPath; if (p > 0 && p < 1) { corte.style.display = 'block'; corte.style.left = (x - 3) + 'px'; } };
  cv.style.clipPath = 'none'; ov.style.clipPath = 'none';
  if (cenaAtual === 'sala') cortina(10.05);
  if (cenaAtual === 'noite') cortina(18.05);
  if (cenaAtual === 'res') cortina(V.resultado - 0.45);

  loja.visible = cenaAtual !== 'sala'; sala.visible = cenaAtual === 'sala';
  marcos.raiz.visible = cenaAtual !== 'sala'; ana.raiz.visible = cenaAtual === 'sala';
  janela.visible = cenaAtual === 'noite';
  // luz por cena
  const ehNoite = cenaAtual === 'noite';
  chave.color.set(ehNoite ? '#6F7FC8' : '#FFE3C8'); chave.intensity = ehNoite ? 1.0 : 3.0;
  hemi.intensity = ehNoite ? 0.4 : 1.15; lampada.intensity = ehNoite ? 0 : 6; contra.intensity = ehNoite ? 1.0 : 1.6;
  cena.background.set(ehNoite ? '#070A14' : '#0A0E1A'); cena.fog.color.copy(cena.background);
  luzCel.intensity = 0;

  const resp = Math.sin(t * 2.2);
  if (cenaAtual === 'loja') {
    // ---- a loja: apresentação e desespero
    const push = seg(t, 0, 10.5, 'sine.inOut');
    olha(-0.05 - 0.1 * push, 1.78, 6.4 - 0.8 * push, -0.2, 1.66, 0);
    const pc = seg(t, V.lojinha - 0.15, 0.7, 'power3.out');
    const bal = 0.12 * Math.exp(-Math.max(0, t - V.lojinha - 0.4) * 2.5) * Math.sin(Math.max(0, t - V.lojinha - 0.4) * 9);
    placa.position.set(-0.3, mix(4.0, 2.5, pc), -1.25); placa.scale.setScalar(0.72); placa.rotation.z = bal; placa.visible = t > V.lojinha - 0.15;
    const tchau = seg(t, V.marcos - 0.2, 0.45, 'power2.out') * (1 - seg(t, 2.3, 0.4, 'power2.inOut'));
    const ergue = seg(t, V.whats - 0.25, 0.5, 'power3.out');
    const caos = seg(t, V.mensagens - 0.2, 0.6, 'power2.out');
    const nervo = seg(t, V.chegam, 0.4, 'power2.out');
    const dig = t > V.responde1 - 0.1 && t < 10.4 ? Math.sin(t * 34) * 0.06 : 0;
    const cel = Math.max(ergue, caos);
    marcos.pose({ x: -0.32, z: 0.05, giro: mix(0.12, 0.05, caos), curva: 0.04 * caos, colZ: 0.03 * Math.sin(t * 1.3),
      cabX: mix(-0.04, 0.22, cel) + 0.02 * resp, cabY: mix(0.05 * Math.sin(t * 0.9), 0.08, cel), cabZ: 0.12 * tchau * Math.sin(t * 9) + 0.06 * caos * Math.sin(t * 5),
      bE: [-0.1 * tchau, mix(0.15, 2.5, tchau) + 0.25 * tchau * Math.sin(t * 11), mix(0, -0.7, tchau), 0],
      bD: [mix(0, -1.05, cel), -0.18, mix(0, -1.45, cel) + dig, 0],
      sorriso: mix(mix(0.75, 0.9, tchau), -0.7, caos), abre: mix(0.35 * tchau, 0.55, nervo), sobr: mix(0.25, -0.2, caos) + 0.9 * nervo, preocupa: mix(0, 0.9, caos),
      pisca: pisc(t, [1.4, 4.6, 7.3]), olhar: cel > 0.5 ? [0.3, -0.7] : [0, 0], celRot: [0.5, 0.25, 0] });
    // notificações em volta da cabeça
    const [hx, hy] = tela(marcos.cab, 0.0);
    notifs.forEach((n, i) => {
      const t0 = i < 3 ? V.mensagens + i * 0.35 : i < 5 ? V.responde1 - 0.2 + (i - 3) * 0.3 : V.chegam + (i - 5) * 0.06;
      if (t < t0) return;
      const a = seg(t, t0, 0.45, 'back.out(2)');
      const w = n.e.offsetWidth || 200; const nx = Math.min(1050 - w, Math.max(30, hx + n.dx * 0.9)); const ny = Math.max(470, hy + n.dy * 0.85 + 60);
      mostra(n.e, 1, nx, ny + Math.sin(t * 5 + i) * 5 + (1 - a) * 40, `scale(${0.6 + 0.4 * a})`);
    });
  } else if (cenaAtual === 'sala') {
    // ---- a Ana: pergunta, espera, vai para a concorrência
    const anda = seg(t, V.comprado - 0.15, 1.5, 'power1.in');
    const pan = seg(t, V.comprado - 0.4, 1.6, 'power2.inOut');
    
    const gira = seg(t, V.as4 - 0.35, 1.1, 'power3.inOut'), min = 120 * gira;
    ponteiros.m.rotation.z = -min / 60 * Math.PI * 2; ponteiros.h.rotation.z = -(2 + min / 60) / 12 * Math.PI * 2;
    const espera = seg(t, V.ninguem - 0.2, 0.6, 'power2.out'), brava = seg(t, V.as4 + 0.3, 0.5, 'power2.out'), pergunta = seg(t, V.ana - 0.1, 0.5, 'power2.out');
    const fase = Math.max(0, t - (V.comprado - 0.15)) * 9.5;
    const passo = Math.sin(fase) * 0.55 * Math.min(1, anda * 4);
    const ax = -0.45 + 3.2 * anda;
    const segue = mix(-0.25, Math.min(2.2, ax + 0.4), pan);
    olha(segue + 0.1, 1.75, 6.2, segue, 1.62, -0.4);
    const vira = seg(t, V.comprado - 0.25, 0.45, 'power2.inOut');
    const bate = espera * (1 - brava) * Math.max(0, Math.sin(t * 9)) * 0.15;
    ana.pose({ x: ax, z: -0.35 - 0.6 * anda, y: Math.abs(Math.sin(fase)) * 0.025 * Math.min(1, anda * 4), giro: mix(0.15, 1.35, vira),
      curva: 0.02, colZ: 0.03 * Math.sin(t * 1.4) + 0.05 * espera * (1 - vira),
      cabX: mix(mix(0.05, 0.25, pergunta), -0.05, espera) * (1 - vira), cabY: mix(0, -0.35, espera) * (1 - brava) * (1 - vira), cabZ: 0.08 * espera * (1 - vira),
      bE: [mix(0, 0.2, espera) + passo * -0.8, mix(0.12, 0.5, espera) * (1 - vira) + 0.12 * vira, mix(0, -1.6, espera) * (1 - vira), 0],
      bD: [mix(0, -1.0, pergunta) * (1 - vira) + passo * 0.8 * vira, -0.15, mix(0, -1.5, pergunta) * (1 - vira), 0],
      pernas: [passo, Math.max(0, -passo) * 1.2, -passo, Math.max(0, passo) * 1.2],
      sorriso: mix(0.6, -0.7, Math.max(espera, brava)), abre: 0.25 * pergunta * (1 - espera), sobr: mix(0.3, -0.7, brava), preocupa: mix(0, 0.6, espera) * (1 - brava),
      pisca: pisc(t, [11.0, 14.2, 16.0]), olhar: pergunta > 0.5 && espera < 0.5 ? [0.2, -0.6] : [0.6, 0.2], celRot: [0.4, 0.2, 0], cel: anda < 0.05 });
    // balões, relógio e hora
    const [hx, hy] = tela(ana.cab, 0.0);
    const qb = [V.preco - 0.35, V.ninguem + 0.5], some = seg(t, V.comprado - 0.3, 0.3, 'power2.in');
    anaB.forEach((b, i) => { if (t < qb[i]) return; const a = seg(t, qb[i], 0.45, 'back.out(2)'); mostra(b, 1 - some, hx + 130, hy - 190 + i * 100 + (1 - a) * 40, `scale(${0.6 + 0.4 * a})`); });
    if (t > V.ninguem) mostra(semResp, seg(t, V.ninguem, 0.4, 'power2.out') * (1 - some), hx + 140, hy + 20);
    const [cx_, cy_] = tela(relogio, -0.42);
    hora.textContent = (14 + Math.floor(min / 60)) + ':' + String(Math.floor(min % 60)).padStart(2, '0');
    mostra(hora, 1 - seg(t, V.comprado - 0.2, 0.4, 'power2.in'), cx_, cy_, 'translateX(-50%)');
  } else if (cenaAtual === 'noite') {
    // ---- a noite: cansado; o celular acende com o Zeltrio
    const acorda = seg(t, V.ate1 - 0.2, 0.55, 'power3.out');
    const sai = seg(t, V.zeltrio1 - 0.35, 0.55, 'power3.in');
    olha(mix(0.4, 0.0, acorda), mix(1.95, 1.76, acorda) + sai * 2.5, mix(5.8, 5.2, acorda), -0.15, mix(1.5, 1.66, acorda) + sai * 2.5, 0);
    const buzz = t > V.ate1 - 0.45 && t < V.ate1 + 0.25 ? Math.sin(t * 70) * 0.05 : 0;
    marcos.pose({ x: -0.2, z: 0.05, giro: 0.05, curva: mix(0.55, 0.02, acorda), colZ: 0,
      cabX: mix(0.45 + 0.03 * Math.sin(t * 1.2), -0.05, acorda), cabY: mix(-0.2, 0.15, acorda), cabZ: mix(0.15, 0, acorda),
      bE: [mix(-1.25, 0, acorda), mix(0.35, 0.15, acorda), mix(-1.2, 0, acorda), 0],
      bD: [mix(-1.25, -1.3, acorda), mix(-0.35, -0.3, acorda), mix(-1.2, -1.2, acorda) + buzz, 0],
      sorriso: mix(-0.6, 0.9, acorda), abre: 0.55 * acorda, sobr: mix(-0.5, 1, acorda), preocupa: mix(0.6, 0, acorda),
      pisca: Math.max(0.6 * (1 - acorda), pisc(t, [20.3])), olhar: acorda > 0.5 ? [0.25, -0.3] : [0, -0.5], celRot: [mix(0.3, -0.1, acorda), mix(0.2, -0.6, acorda), 0], logo: acorda > 0.35 });
    if (acorda > 0.35) {
      R.render(cena, cam); // garante matrizes atualizadas
      const pq = new THREE.Quaternion(); marcos.cel.parent.getWorldQuaternion(pq);
      const alvo = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.12, -0.25 + 0.04 * Math.sin(t * 3), 0.08));
      marcos.cel.quaternion.copy(pq.invert().multiply(alvo));
    }
    luzCel.intensity = 2.2 * acorda; marcos.cel.updateWorldMatrix(true, false); luzCel.position.setFromMatrixPosition(marcos.cel.matrixWorld); luzCel.position.z += 0.25;
  } else {
    // ---- resultado: tranquilo, café, vendas disparando
    const r0 = V.resultado;
    olha(0.05, 1.78, 6.0 - 0.4 * seg(t, r0, 5, 'sine.inOut'), 0.0, 1.66, 0);
    placa.visible = false;
    const relax = seg(t, r0 - 0.2, 0.8, 'power2.out');
    const respira = seg(t, V.respirar - 0.3, 1.0, 'sine.inOut') * (1 - seg(t, V.respirar + 0.8, 0.8, 'sine.inOut'));
    const vibra = seg(t, V.dispararam - 0.1, 0.45, 'power3.out');
    marcos.pose({ x: -0.45, z: 0.05, giro: 0.2, curva: -0.06 * respira, colZ: 0.02 * Math.sin(t * 1.2),
      cabX: -0.05 - 0.18 * respira + 0.02 * resp, cabY: 0.15 + 0.05 * Math.sin(t * 0.8), cabZ: 0,
      bE: [mix(0, -1.1, relax), -0.15, mix(0, -1.5, relax), 0], bD: [-0.2 * vibra, -mix(0.15, 2.6, vibra) - 0.15 * vibra * Math.sin(t * 9), -0.4 * vibra, 0],
      sorriso: 0.9, abre: 0.2 * respira + 0.6 * vibra, sobr: 0.2 + 0.7 * vibra, preocupa: 0, pisca: Math.max(pisc(t, [38.2]), 0.9 * respira), olhar: [0.3, 0.1],
      cel: false, xicara: relax > 0.05 });
    const ga = seg(t, V.vendas - 0.4, 0.6, 'power3.out');
    graf.style.display = ga > 0 ? 'block' : 'none'; graf.style.transform = `translateX(${(1 - ga) * 560}px)`;
    const sobeG = seg(t, V.dispararam - 0.05, 1.3, 'power3.out');
    gBar.forEach((b, i) => { const H = +b.dataset.h, h = H * (0.25 + 0.75 * seg(t, V.dispararam - 0.05 + i * 0.07, 0.6, 'power3.out')); b.setAttribute('y', 440 - h); b.setAttribute('height', h); });
    gSeta.style.strokeDashoffset = 1 - sobeG;
    const L = gSeta.getTotalLength(), p1 = gSeta.getPointAtLength(L * sobeG), p0 = gSeta.getPointAtLength(Math.max(0, L * sobeG - 4));
    gPonta.style.opacity = sobeG > 0.02 ? 1 : 0; gPonta.setAttribute('transform', `translate(${p1.x} ${p1.y}) rotate(${Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI})`);
    gNum.textContent = brl(48250 * sobeG);
    felizes.forEach((b, i) => { const t0 = V.respirar - 0.6 + i * 0.55; if (t < t0) return; const a = seg(t, t0, 0.45, 'back.out(1.8)'); mostra(b, 1, FEL_POS[i][0], FEL_POS[i][1] + (1 - a) * 40 + Math.sin(t * 3 + i) * 4, `scale(${0.7 + 0.3 * a})`); });
    const sai = seg(t, V.fimCta - 0.35, 0.55, 'power3.in');
    cv.style.transform = ov.style.transform = `translateY(${-sai * 700}px)`; cv.style.opacity = ov.style.opacity = 1 - seg(t, V.fimCta - 0.1, 0.35, 'power2.in');
  }
  if (cenaAtual !== 'res') { cv.style.transform = ov.style.transform = 'none'; cv.style.opacity = ov.style.opacity = 1; }
  if (cenaAtual === 'noite') {
    const sai = seg(t, V.zeltrio1 - 0.35, 0.5, 'power3.in');
    cv.style.opacity = ov.style.opacity = 1 - seg(t, V.zeltrio1 - 0.2, 0.35, 'power2.in');
    cv.style.transform = `translateY(${-sai * 500}px)`;
  }
  R.render(cena, cam);
}

window.historia = historia;
window.HIST_OK = true;
tudo(0);
window.addEventListener('load', () => tudo(tl.time()));
document.fonts.ready.then(() => tudo(tl.time()));
