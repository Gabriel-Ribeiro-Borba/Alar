// A asa: um semiplano de planador com 17 vãos (módulos técnicos) e duas longarinas (inglês e carreira).
// Perfil.* é o desenho da nervura, usado também em SVG nas páginas. Asa.* é a cena 3D (Three.js).
{
const M = .045, Pm = .4, T = .135, LONG = [.27, .62];
const cam = x => x < Pm ? M / Pm ** 2 * (2 * Pm * x - x * x) : M / (1 - Pm) ** 2 * (1 - 2 * Pm + 2 * Pm * x - x * x);
const esp = x => 5 * T * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4);
const corda = (n, ate = 1) => Array.from({ length: n + 1 }, (_, i) => ate * (1 - Math.cos(Math.PI * i / n)) / 2);
const FUROS = { 1: [.43], 2: [.16, .44], 3: [.155, .43, .71], 4: [.155, .37, .49, .71], 5: [.15, .37, .49, .71, .8] };

window.Perfil = {
  contorno: (n = 34) => { const xs = corda(n); return [...xs.map(x => [x, cam(x) + esp(x)]), ...xs.slice(1, -1).reverse().map(x => [x, cam(x) - esp(x)])]; },
  furos: n => (FUROS[Math.min(5, Math.max(1, n))]).map(x => ({ x, y: cam(x), r: esp(x) * .7 })),
  longarinas: LONG.map(x => ({ x, y: cam(x), h: esp(x) * 2 })),
  // Nervura em SVG. feitos: lista de booleanos, um por aula
  svg(n, feitos = [], cl = "") {
    const p = Perfil.contorno(70).map(([x, y]) => `${(x * 100).toFixed(2)} ${(-y * 100).toFixed(2)}`).join("L");
    return `<svg class="nervura ${cl}" viewBox="-1 -12.5 102 17.5" aria-hidden="true"><path class="alma" d="M${p}Z"/>${Perfil.longarinas.map(l => `<rect class="long" x="${l.x * 100 - .9}" y="${-(l.y + l.h * .36) * 100}" width="1.8" height="${l.h * 72}"/>`).join("")}${Perfil.furos(n).map((f, i) => `<circle class="furo ${feitos[i] ? "on" : ""}" cx="${f.x * 100}" cy="${-f.y * 100}" r="${f.r * 100}"/>`).join("")}</svg>`;
  }
};

let R = null; // renderizador único, reaproveitado entre visitas à tela inicial
const N = 17, reduz = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const cordaEm = s => 3.3 * (1 - .52 * s) * (s > .93 ? 1 - (s - .93) * 1.6 : 1);
const est = i => { const s = i / N, c = cordaEm(s); return { x: i * 1.06, y: s * s * 1.25, z: .3 * (3.3 - c), c }; };

function monta(furos) {
  const { THREE } = window, cena = new THREE.Scene();
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.localClippingEnabled = true;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false;
  // ambiente: três painéis de luz suave, como em um hangar
  const amb = new THREE.Scene(); amb.background = new THREE.Color(0x0e2b2f);
  const luz = (w, h, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); amb.add(m); };
  luz(14, 5, 0, 9, 2, 0xfff1dc, 7); luz(5, 9, -11, 3, 4, 0xffe9cf, 4); luz(12, 4, 6, 2, -12, 0x8fc6cc, 3); 
  const pm = new THREE.PMREMGenerator(r); cena.environment = pm.fromScene(amb, .03).texture; pm.dispose();
  cena.fog = new THREE.Fog(0x174247, 17, 46);
  const sol = new THREE.DirectionalLight(0xfff0dc, 2.5); sol.position.set(-1, 14, 8); sol.target.position.set(9, 0, 1); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -13, right: 13, top: 8, bottom: -8, near: 2, far: 34 }); sol.shadow.bias = -.0006; sol.shadow.normalBias = .02;
  cena.add(sol, sol.target);

  // madeira: veios desenhados em canvas
  const tela = document.createElement("canvas"); tela.width = 512; tela.height = 256; const g = tela.getContext("2d");
  g.fillStyle = "#dcc09a"; g.fillRect(0, 0, 512, 256);
  let sem = 7; const al = () => (sem = sem * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 90; i++) { const y = al() * 256, a = al() * 4; g.strokeStyle = `rgba(${al() > .5 ? "120,84,50" : "248,232,204"},${.05 + al() * .16})`; g.lineWidth = .5 + al() * 2.2; g.beginPath(); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 512 * Math.PI * 2 + a) * 3); g.stroke(); }
  const veio = new THREE.CanvasTexture(tela); veio.wrapS = veio.wrapT = THREE.RepeatWrapping; veio.colorSpace = THREE.SRGBColorSpace; veio.anisotropy = 4;
  const mad = (cor = 0xffffff, rug = .52) => new THREE.MeshStandardMaterial({ map: veio, color: cor, roughness: rug, metalness: 0, envMapIntensity: .75 });
  const madN = mad(), madL = mad(0xe6d3b4, .45), madE = mad(0xa88a66, .5);
  const asa = new THREE.Group(); cena.add(asa);
  const add = (geo, mat, pai = asa) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; pai.add(m); return m; };
  const forma = (c, n, ate) => {
    const s = new THREE.Shape();
    if (ate) { const xs = corda(14, ate); xs.forEach((x, i) => s[i ? "lineTo" : "moveTo"](x * c, (cam(x) + esp(x) * .985) * c)); [...xs].reverse().forEach(x => s.lineTo(x * c, (cam(x) - esp(x) * .985) * c)); return s; }
    Perfil.contorno().forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x * c, y * c));
    if (n) for (const f of Perfil.furos(n)) { const h = new THREE.Path(); h.absarc(f.x * c, f.y * c, f.r * c, 0, Math.PI * 2, true); s.holes.push(h); }
    return s;
  };
  const placa = (sh, e) => { const q = new THREE.ExtrudeGeometry(sh, { depth: e, bevelEnabled: true, bevelThickness: .008, bevelSize: .008, bevelSegments: 1, curveSegments: 28 }); const uv = q.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .32, uv.getY(i) * .8); q.rotateY(-Math.PI / 2); return q; };
  const nerv = [];
  for (let i = 0; i <= N; i++) { const e = est(i), m = add(placa(forma(e.c, i ? furos[i - 1] : 3), i ? .07 : .13), madN.clone()); m.position.set(e.x, e.y, e.z); m.userData.i = i - 1; nerv.push(m); }
  for (let i = 0; i < N; i++) { const a = est(i), b = est(i + .5); const m = add(placa(forma(b.c, 0, .27), .035), madL); m.position.set(b.x, (a.y + est(i + 1).y) / 2, b.z); }
  // peças que correm ao longo da envergadura
  const corre = (x, y, raio, mat, lados = 6) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: N + 1 }, (_, i) => { const e = est(i); return new THREE.Vector3(e.x, e.y + y * e.c, e.z + x * e.c); })), 110, raio, lados), mat);
  corre(.008, 0, .058, madE, 10); corre(.985, .0025, .024, madE, 6);
  for (const x of [.09, .18, .4, .52, .76]) corre(x, cam(x) + esp(x) * .97, .02, madL, 5);
  for (const x of [.18, .45, .76]) corre(x, cam(x) - esp(x) * .97, .017, madL, 5);
  // ponta arredondada
  const f = est(N), v = (x, y, z) => new THREE.Vector3(f.x + x, f.y + y, f.z + z);
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v(0, 0, .01), v(.42, .05, f.c * .2), v(.56, .07, f.c * .5), v(.36, .04, f.c * .85), v(0, 0, f.c * .985)]), 40, .045, 8), madE);
  // longarinas: viga em I com quatro trechos (um por módulo de inglês e de carreira)
  const longs = LONG.map(px => Array.from({ length: 4 }, (_, k) => {
    const g2 = new THREE.Group(); asa.add(g2); const mat = mad(0xb99a74, .42);
    const viga = (dy, esc, larg) => { const p = [], ind = [], uv = [], n0 = Math.round(k * N / 4 * 4), n1 = Math.round((k + 1) * N / 4 * 4); for (let j = n0; j <= n1; j++) { const e = est(j / 4), y = cam(px) * e.c + dy * esp(px) * e.c, h = esc * esp(px) * e.c, z = e.z + px * e.c; for (const [a, b] of [[-1, -1], [-1, 1], [1, 1], [1, -1]]) { p.push(e.x, e.y + y + b * h, z + a * larg); uv.push(e.x * .3, (a + b) * .1); } } for (let j = 0; j < n1 - n0; j++) for (let q = 0; q < 4; q++) { const a = j * 4 + q, b = j * 4 + (q + 1) % 4; ind.push(a, b, a + 4, b, b + 4, a + 4); } const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); o.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); o.setIndex(ind); const nn = o.toNonIndexed(); nn.computeVertexNormals(); add(nn, mat, g2); };
    viga(.72, .12, .06); viga(-.72, .12, .06); viga(0, .66, .016); return mat;
  }));
  // tela de linho: um pano por vão, com leve barriga entre nervuras, revelado por plano de corte
  const pano = Array.from({ length: N }, (_, i) => {
    const o = Perfil.contorno(26).concat([[0, cam(0)]]), p = [], ind = [], K = 8, L = o.length;
    for (let k = 0; k <= K; k++) { const s = i + k / K, e = est(s), fr = Math.sin(Math.PI * (k / K)), a0 = est(i), a1 = est(i + 1), y0 = a0.y + (a1.y - a0.y) * k / K; for (const [x, y] of o) { const m = cam(x), d = (y - m) * (1.045 - .07 * fr * Math.min(1, x * 5)); p.push(e.x, y0 + (m + d) * e.c, e.z + x * e.c); } }
    for (let k = 0; k < K; k++) for (let j = 0; j < L - 1; j++) { const a = k * L + j, b = a + L; ind.push(a, a + 1, b, a + 1, b + 1, b); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); geo.setIndex(ind); geo.computeVertexNormals();
    const faz = (op, cor, ord) => { const pl = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: cor, roughness: .62, side: 2, transparent: true, opacity: op, clippingPlanes: [pl], depthWrite: op > .5, envMapIntensity: .7 })); m.renderOrder = ord; m.visible = false; asa.add(m); return { m, pl, set(q) { m.visible = q > .001; pl.constant = est(i).x + (est(i + 1).x - est(i).x) * q + .01; } }; };
    const real = faz(.9, 0xebe5d6, 2), prev = faz(.26, 0xeaf4f2, 3); real.m.castShadow = true; return { real, prev };
  });
  const camera = new THREE.PerspectiveCamera(26, 2, .5, 80);
  r.domElement.setAttribute("aria-hidden", "true");
  return { THREE, r, cena, asa, nerv, longs, pano, camera, sol, visto: Array(N).fill(0), alvo: Array(N).fill(0), prev: 0, atual: 0, foco: -1, px: 0, py: 0, cx: 0, cy: 0, entra: 0 };
}

const VERM = 0xe2442c;
function pinta() {
  const { nerv, pano, r } = R;
  nerv.forEach((m, k) => { const i = k - 1, on = i === (R.foco >= 0 ? R.foco : R.atual); m.material.color.set(on ? VERM : 0xffffff); m.material.map = on ? null : R.longs.veio; m.material.needsUpdate = m.userData.on !== on; m.userData.on = on; });
  pano.forEach((p, i) => { p.real.set(R.visto[i]); p.prev.set(Math.max(0, Math.min(1, R.prev - i)) > R.visto[i] ? Math.max(0, Math.min(1, R.prev - i)) : 0); });
  r.shadowMap.needsUpdate = true;
}
function quadro(t) {
  R.id = 0; if (!R.el?.isConnected) return;
  let vivo = false; const dt = Math.min(.05, (t - (R.t || t)) / 1000); R.t = t;
  if (R.entra < 1) { R.entra = Math.min(1, R.entra + dt / 2.6); vivo = true; }
  R.cx += (R.px - R.cx) * .07; R.cy += (R.py - R.cy) * .07; if (Math.abs(R.px - R.cx) + Math.abs(R.py - R.cy) > .002) vivo = true;
  if (R.entra > .55) { let mudou = false; R.visto = R.visto.map((v, i) => { const d = R.alvo[i] - v; if (Math.abs(d) < .002) return R.alvo[i]; mudou = true; return v + Math.sign(d) * Math.min(Math.abs(d), dt * 1.5); }); if (mudou) { vivo = true; pinta(); } }
  const e = 1 - (1 - R.entra) ** 4, { camera } = R, V = R.THREE.Vector3, w = R.w / R.h;
  const [p0, a0, p1, a1] = w < 1.15
    ? [new V(-5, 3.6, 7), new V(1, .3, 1.4), new V(-7.2, 7.4, 9.6), new V(5.6, -.35, 1.2)]
    : [new V(-3.4, 2.1, 7.2), new V(2.4, .2, 1.4), new V(-4.9, 6.1, 13.6), new V(7.35, .35, .5)];
  camera.position.lerpVectors(p0, p1, e).add(new V(R.cx * 1.5, R.cy * -.9, 0)); camera.lookAt(new V().lerpVectors(a0, a1, e));
  enquadra(camera, p1, a1, w);
  R.r.render(R.cena, camera); R.aoMover?.();
  if (vivo) pede();
}
// Ajusta a lente para a asa caber inteira no palco, em qualquer proporção de tela.
// Sobrando largura, ela encosta à direita e deixa o título livre.
function enquadra(camera, pos, mira, w) {
  const { THREE } = R, chave = w.toFixed(3);
  if (R.lente?.chave !== chave) {
    const c = new THREE.PerspectiveCamera(); c.position.copy(pos); c.lookAt(mira); c.updateMatrixWorld(); const inv = c.matrixWorld.clone().invert(), X = [], Y = [];
    for (let i = 0; i <= N; i++) { const e = est(i); for (const [x, y] of [[0, 0], [.1, .1], [.36, .115], [.6, .09], [1, 0], [.12, -.04]]) { const v = new THREE.Vector3(e.x + (i === N ? .5 : 0), e.y + y * e.c, e.z + x * e.c).applyMatrix4(inv); X.push(v.x / -v.z); Y.push(v.y / -v.z); } }
    const x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
    const t = Math.max((x1 - x0) / 2 / w / .96, (y1 - y0) / 2 / .93), folga = t * w - (x1 - x0) / 2;
    R.lente = { chave, t, dx: (x0 + x1) / 2 - folga * .55, dy: w < 1.15 ? (y0 + y1) / 2 : y0 + t * .95 };
  }
  const { t, dx, dy } = R.lente;
  camera.projectionMatrix.makePerspective((dx - t * w) * camera.near, (dx + t * w) * camera.near, (dy + t) * camera.near, (dy - t) * camera.near, camera.near, camera.far);
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}
const pede = () => { if (R && !R.id) R.id = requestAnimationFrame(quadro); };

window.Asa = {
  // Devolve false se não houver WebGL ou a biblioteca não tiver carregado
  montar(el, { furos, valores, atual, aoPassar, aoClicar, aoMover }) {
    try {
      if (!window.THREE) return false;
      if (!R) { R = monta(furos); R.longs.veio = R.nerv[0].material.map; if (reduz()) R.entra = 1; }
    } catch { R = null; return false; }
    Object.assign(R, { el, aoMover, atual, foco: -1, prev: 0, alvo: valores, t: 0 }); if (reduz()) R.visto = [...valores];
    el.prepend(R.r.domElement);
    const c = R.r.domElement, raio = new R.THREE.Raycaster();
    const mede = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; R.w = w; R.h = h; R.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.r.setSize(w, h, false); pede(); };
    R.obs?.disconnect(); R.obs = new ResizeObserver(mede); R.obs.observe(el); mede();
    const acha = e => { const b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let m = -1, d = 60; for (let i = 0; i < N; i++) { const q = Asa.ponto(i, .3), z = Asa.ponto(i, .8), ds = Math.hypot(x - (q.x + z.x) / 2, (y - (q.y + z.y) / 2) * .6); if (ds < d) { d = ds; m = i; } } return m; };
    c.onpointermove = e => { if (e.pointerType === "touch") return; const b = c.getBoundingClientRect(); R.px = (e.clientX - b.left) / b.width - .5; R.py = (e.clientY - b.top) / b.height - .5; if (reduz()) R.px = R.py = 0; const i = acha(e); c.style.cursor = i >= 0 ? "pointer" : ""; if (i !== R.ult) { R.ult = i; if (i >= 0) aoPassar?.(i); } pede(); };
    c.onpointerleave = () => { R.px = R.py = 0; R.ult = -1; pede(); };
    c.onclick = e => { const i = acha(e); if (i >= 0) aoClicar?.(i); };
    pinta(); pede(); return true;
  },
  ativa: () => !!R?.w,
  focar(i) { if (!R || (R.foco === i && R.prev === i + 1)) return; R.foco = i; R.prev = i + 1; pinta(); pede(); },
  ponto(i, k = .3) { const e = est(i + 1), v = new R.THREE.Vector3(e.x, e.y + (cam(k) + esp(k)) * e.c, e.z + k * e.c).project(R.camera); return { x: (v.x + 1) / 2 * R.w, y: (1 - v.y) / 2 * R.h }; }
};
}
