// Shared 3D ICONIC bottle for the Lyon Coco test pages.
// Pages need an importmap for "three" and "three/addons/" (see index-1.html).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/* ====== EDIT ME ====== */
export const WHATSAPP_NUMBER = ''; // e.g. '923001234567' (country code, no + or spaces)
export const PRODUCTS = { iconic: { short: 'Iconic' }, vento: { short: 'Vento' } };
export const PRODUCT = PRODUCTS.iconic;
/* ===================== */

export function waLinks(msg = "Hi Lyon Coco, I'd like to order Iconic.") {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  document.querySelectorAll('.wa').forEach(a => { a.href = a.dataset.msg ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(a.dataset.msg)}` : url; a.target = '_blank'; a.rel = 'noopener'; });
}

function drawIconicLabel(canvas, name) {
  const LW = canvas.width, x = canvas.getContext('2d'), cx = LW / 2, gold = '#cfa650';
  x.fillStyle = '#0a0a0a'; x.fillRect(0, 0, LW, canvas.height); x.translate(0, (canvas.height - 1115) / 2);
  x.textAlign = 'center'; x.fillStyle = gold; x.strokeStyle = gold;
  x.lineWidth = 3; x.strokeRect(cx - 62, 70, 124, 124); x.lineWidth = 1; x.strokeRect(cx - 54, 78, 108, 108);
  x.font = '400 78px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '-10px'; x.fillText('LC', cx - 5, 154);
  x.font = '400 24px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '9px'; x.fillText('LYON COCO', cx + 4, 240);
  x.fillRect(cx - 40, 270, 80, 1.5);
  x.font = '400 92px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '16px';
  x.fillText(name.toUpperCase(), cx + 8, 500);
  x.font = '400 24px Jost, sans-serif'; x.letterSpacing = '8px'; x.fillText('AIR IN MOTION', cx + 4, 570);
  const g = x.createRadialGradient(cx, 760, 0, cx, 760, 230);
  g.addColorStop(0, 'rgba(255,230,160,1)'); g.addColorStop(.12, 'rgba(240,180,70,.85)'); g.addColorStop(.4, 'rgba(200,130,30,.3)'); g.addColorStop(1, 'rgba(200,130,30,0)');
  x.save(); x.translate(cx, 760); x.scale(1, 0.34); x.translate(-cx, -760); x.fillStyle = g; x.fillRect(cx - 260, 500, 520, 520); x.restore();
  x.fillStyle = 'rgba(255,236,190,.95)'; x.fillRect(cx - 150, 759, 300, 2);
  x.fillStyle = gold; x.font = '400 20px Jost, sans-serif'; x.letterSpacing = '5px';
  x.fillText('AIR FRESHENER FOR HOME & CAR', cx + 2, 930);
  x.letterSpacing = '4px'; x.font = '400 18px Jost, sans-serif'; x.fillText('250ML  ·  6.8 FL.OZ', cx + 2, 985);
}


function drawVentoLabel(canvas) {
  const W = canvas.width, H = canvas.height, x = canvas.getContext('2d'), cx = W / 2, br = '#6a4a30', gold = '#c79a45';
  x.fillStyle = '#f3e8d6'; x.fillRect(0, 0, W, H);
  // soft marble streaks
  x.lineWidth = 26; x.lineCap = 'round';
  const streak = (sx, ex, a, c) => { x.strokeStyle = `rgba(${c},${a})`; x.beginPath(); x.moveTo(sx, 0); x.bezierCurveTo(sx + (ex - sx) * 0.2, H * 0.3, ex, H * 0.55, ex - 30, H); x.stroke(); };
  streak(cx + 290, cx + 250, 0.35, '170,120,60'); streak(cx + 330, cx + 300, 0.2, '110,70,40'); streak(cx - 300, cx - 270, 0.18, '190,140,80');
  // positions were laid out for a 900px label; spread them over the real height (text itself is not stretched)
  const k = H / 900, Y = v => Math.round(v * k);
  x.textAlign = 'center'; x.fillStyle = br; x.strokeStyle = br;
  x.lineWidth = 3; x.strokeRect(cx - 60, Y(36), 120, 120); x.lineWidth = 1; x.strokeRect(cx - 52, Y(36) + 8, 104, 104);
  x.font = '400 74px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '-9px'; x.fillText('LC', cx - 4, Y(36) + 88);
  x.font = '400 20px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '8px'; x.fillText('LYON COCO', cx + 4, Y(170) + 10);
  x.font = '400 128px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '12px'; x.fillText('VENTO', cx + 6, Y(300));
  x.font = '400 19px Jost, sans-serif'; x.letterSpacing = '8px'; x.fillText('AIR IN MOTION', cx + 4, Y(346));
  x.fillRect(cx - 30, Y(376), 60, 1.5);
  const items = [['NATURAL', 'ESSENCE'], ['PREMIUM', 'ODOR'], ['LONG', 'LASTING'], ['FOR HOME', '& CAR']];
  items.forEach((t, i) => {
    const ix = cx + (i - 1.5) * 118, iy = Y(440);
    x.lineWidth = 1.5; x.beginPath(); x.arc(ix, iy, 26, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.arc(ix, iy, 8, 0, Math.PI * 2); x.stroke();
    x.font = '400 13px Jost, sans-serif'; x.letterSpacing = '1px'; x.fillText(t[0], ix, iy + 52); x.fillText(t[1], ix, iy + 69);
  });
  x.strokeStyle = gold; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, Y(610), 56, 0, Math.PI * 2); x.stroke();
  x.fillStyle = br; x.font = '400 13px Jost, sans-serif'; x.letterSpacing = '2px'; x.fillText('UPTO', cx, Y(610) - 22);
  x.font = '400 52px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '0px'; x.fillText('12', cx, Y(610) + 20);
  x.font = '400 13px Jost, sans-serif'; x.letterSpacing = '2px'; x.fillText('HOURS', cx, Y(610) + 42);
  x.font = '400 17px Jost, sans-serif'; x.letterSpacing = '5px'; x.fillText('AIR FRESHENER FOR', cx + 2, Y(715)); x.fillText('HOME & CAR', cx + 2, Y(715) + 26);
  x.fillStyle = gold; x.fillRect(cx - 135, Y(790), 270, 70);
  x.fillStyle = '#fff'; x.font = '400 38px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '10px'; x.fillText('250ML', cx + 5, Y(790) + 49);
}

function drawLabel(canvas, product) {
  if (product === 'vento') drawVentoLabel(canvas); else drawIconicLabel(canvas, 'Iconic');
}

export class Studio {
  constructor(canvas, { preserve = false, dist = 11.5, fov = 30, pixelRatio, product = 'iconic' } = {}) {
    this.canvas = canvas;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: preserve });
    r.setPixelRatio(pixelRatio ?? Math.min(devicePixelRatio, 2));
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1; r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();

    // dark studio environment with strip lights, for glossy reflections
    const env = new THREE.Scene();
    env.add(new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), new THREE.MeshBasicMaterial({ color: 0x060606, side: THREE.BackSide })));
    const panel = (w, h, x, y, z, i, c = 0xffffff) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    panel(1.4, 14, -9, 0, 5, 7); panel(1.2, 14, 9, 0, 3, 4, 0xfff0d8); panel(10, 1.6, 0, 10, 0, 6); panel(6, 6, 0, -2, -10, 1.5, 0xffe6b8); panel(8, 1, 0, -9, 6, 2);
    const pm = new THREE.PMREMGenerator(r);
    this.scene.environment = pm.fromScene(env, 0.02).texture;

    this.camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
    this.camera.position.set(0, 0.1, dist);

    this.pivot = new THREE.Group(); this.bottle = new THREE.Group(); this.pivot.add(this.bottle); this.scene.add(this.pivot);
    this.view = { ry: 0.45, rx: 0, y: 0, s: 1 };
    this._build(product);
    this._shadow();
    this.ready = (document.fonts ? Promise.all([
      document.fonts.load('400 92px "Cormorant Garamond"'), document.fonts.load('400 20px Jost')]).catch(() => { }) : Promise.resolve())
      .then(() => { drawLabel(this.labelCanvas, this.product); this.labelTex.needsUpdate = true; });
  }

  _build(product = 'iconic') {
    const bottle = this.bottle, V = product === 'vento';
    this.product = product;
    const gloss = new THREE.MeshPhysicalMaterial({ color: 0x0c0c0d, roughness: 0.16, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.7 });
    const matte = new THREE.MeshPhysicalMaterial({ color: 0x151516, roughness: 0.45, metalness: 0.1, clearcoat: 0.3, envMapIntensity: 1.2 });
    // proportions measured from the Instagram photos: Iconic is tall and slim, Vento is wider
    const R = V ? 0.52 : 0.46, S = V ? 1.75 : 1.55, sc = V ? 0.74 : 0.8, P = [[0, -1.75]];
    for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; P.push([R - 0.08 + Math.sin(a) * 0.08, -1.75 + 0.08 - Math.cos(a) * 0.08]); }
    P.push([R, S]);
    for (let i = 1; i <= 14; i++) { const t = i / 14; P.push([R - (R - 0.22) * Math.sin(t * Math.PI / 2), S + 0.42 * (1 - Math.cos(t * Math.PI / 2))]); }
    P.push([0.22, S + 0.55], [0.22, S + 0.67], [0, S + 0.67]);
    const profile = P.map(p => new THREE.Vector2(p[0], p[1]));
    if (!V) {
      bottle.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 96), gloss));
    } else {
      // clear PET bottle with golden liquid
      const L = [[0, -1.7]];
      for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; L.push([R - 0.1 + Math.sin(a) * 0.065, -1.7 + 0.07 - Math.cos(a) * 0.07]); }
      L.push([R - 0.035, S - 0.05], [0, S - 0.05]);
      bottle.add(new THREE.Mesh(new THREE.LatheGeometry(L.map(p => new THREE.Vector2(p[0], p[1])), 96),
        new THREE.MeshPhysicalMaterial({ color: 0xe2a63c, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.92, emissive: 0xb87a1a, emissiveIntensity: 0.3, envMapIntensity: 1 })));
      const shell = new THREE.Mesh(new THREE.LatheGeometry(profile, 96),
        new THREE.MeshPhysicalMaterial({ color: 0xfff6e6, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.2, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2, depthWrite: false }));
      shell.renderOrder = 4; bottle.add(shell);
    }
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 64), matte); collar.position.y = S + 0.83; bottle.add(collar);
    for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.01, 10, 64), gloss); r.rotation.x = Math.PI / 2; r.position.y = S + 0.71 + i * 0.09; bottle.add(r); }

    const head = new THREE.Group(); head.position.y = S + 1.3; head.scale.setScalar(1.28); bottle.add(head);
    head.add(new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.46, 0.4, 6, 0.16), gloss));
    const hTop = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.08, 40), matte); hTop.position.y = 0.26; head.add(hTop);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.42, 32), gloss); nozzle.rotation.x = Math.PI / 2; nozzle.position.set(0, 0.04, 0.4); head.add(nozzle);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 24), new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 1 })); tip.rotation.x = Math.PI / 2; tip.position.set(0, 0.04, 0.61); head.add(tip);
    const ts = new THREE.Shape(); ts.moveTo(0, 0); ts.quadraticCurveTo(0.2, -0.1, 0.36, -0.74); ts.lineTo(0.47, -0.7); ts.quadraticCurveTo(0.38, -0.02, 0.14, 0.12); ts.lineTo(0, 0.12);
    const tg = new THREE.ExtrudeGeometry(ts, { depth: 0.16, bevelEnabled: true, bevelSize: 0.028, bevelThickness: 0.028, bevelSegments: 4, curveSegments: 16 }); tg.translate(0, 0, -0.08);
    const trigger = new THREE.Mesh(tg, gloss); trigger.rotation.y = Math.PI / 2; trigger.position.set(0, -0.1, 0.16); head.add(trigger);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.2, 48), matte); stalk.position.y = -0.3; head.add(stalk);

    // label sized so text is not stretched: canvas pixels per world unit match in both directions
    const lh = V ? 2.45 : 2.18, ly = V ? -0.52 : -0.07, ppu = 2048 / (2 * Math.PI * R);
    this.labelCanvas = document.createElement('canvas'); this.labelCanvas.width = 2048; this.labelCanvas.height = Math.round(lh * ppu);
    drawLabel(this.labelCanvas, product);
    this.labelTex = new THREE.CanvasTexture(this.labelCanvas); this.labelTex.colorSpace = THREE.SRGBColorSpace; this.labelTex.anisotropy = 8;
    const label = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.003, R + 0.003, lh, 96, 1, true, -Math.PI, Math.PI * 2),
      new THREE.MeshStandardMaterial({ map: this.labelTex, emissiveMap: this.labelTex, emissive: 0xffffff, emissiveIntensity: V ? 0.3 : 0.5, roughness: 0.4, metalness: V ? 0 : 0.2, envMapIntensity: 0.8 }));
    label.position.y = ly; bottle.add(label);
    bottle.scale.setScalar(sc);
    bottle.position.y = -1.95 + 1.75 * sc;
  }

  _shadow() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2; this.shadow.position.y = -1.95; this.pivot.add(this.shadow);
  }

  // swap to another product (rebuilds the bottle model)
  setProduct(product) {
    if (product === this.product) return;
    while (this.bottle.children.length) this.bottle.remove(this.bottle.children[0]);
    this._build(product);
  }

  // Scene props around the bottle: 'driftwood' (wood + blossom branch) or 'soil' (soil mound + flowers)
  addDecor(kind) {
    const g = new THREE.Group(); g.position.y = -2.0; this.pivot.add(g); this.decor = g;
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x8a6a4a, 1.3));
    const dl = new THREE.DirectionalLight(0xffffff, 2.4); dl.position.set(-3, 6, 5); this.scene.add(dl);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const std = (color, rough = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, envMapIntensity: 0.4 });
    const blob = (rx, ry, rz, color, amp, f = 3) => {
      const geo = new THREE.IcosahedronGeometry(1, 5), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const n = Math.sin(x * f + 1.3) * Math.sin(y * f * 0.9 + 0.4) * Math.cos(z * f * 1.1) + 0.5 * Math.sin(x * f * 2.3 + z * 1.7);
        const k = 1 + amp * n; p.setXYZ(i, x * k, y * k, z * k);
      }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, std(color, 0.95)); m.scale.set(rx, ry, rz); return m;
    };
    const tube = (pts, r, mat, seg = 60) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), seg, r, 8), mat);

    if (kind === 'driftwood') {
      const w = blob(2.0, 0.55, 1.25, 0x6b4c36, 0.2); w.position.set(0, -0.05, 0); g.add(w);
      const w2 = blob(1.1, 0.4, 0.8, 0x5a3f2c, 0.25, 4); w2.position.set(-1.25, 0.1, 0.35); w2.rotation.z = 0.3; g.add(w2);
      const w3 = blob(1.0, 0.5, 0.7, 0x7a5a42, 0.25, 4); w3.position.set(1.35, 0.15, -0.2); w3.rotation.z = -0.4; g.add(w3);
      const wood = std(0x5a3d28, 0.9), pink = std(0xe9a3a8, 0.7), pink2 = std(0xf6cfd0, 0.7), white = std(0xfbeeee, 0.7);
      const main = [[2.0, 0.2, -0.4], [2.55, 1.4, -0.7], [2.1, 3.0, -0.9], [0.9, 4.2, -1.0], [-0.6, 4.8, -1.1], [-1.9, 5.0, -1.2]];
      g.add(tube(main, 0.07, wood));
      const twigs = [[[2.5, 1.5, -0.7], [3.1, 2.3, -0.8], [3.5, 3.4, -0.9]], [[2.1, 3.0, -0.9], [2.9, 3.7, -1.0], [3.1, 4.6, -1.1]], [[0.9, 4.2, -1.0], [1.4, 5.0, -1.1], [0.9, 5.7, -1.2]], [[-0.6, 4.8, -1.1], [-1.0, 5.6, -1.2], [-0.4, 6.1, -1.2]], [[1.4, 3.7, -0.95], [0.5, 3.4, -0.9], [-0.1, 3.7, -0.9]]];
      twigs.forEach(t => g.add(tube(t, 0.035, wood, 24)));
      [main, ...twigs].forEach(path => {
        const c = new THREE.CatmullRomCurve3(path.map(a => new THREE.Vector3(...a)));
        const n = path === main ? 26 : 12;
        for (let i = 0; i < n; i++) {
          const pt = c.getPoint(rnd()); const f = new THREE.Group();
          const col = [pink, pink2, white][Math.floor(rnd() * 3)];
          for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; const pe = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), col); pe.position.set(Math.cos(a) * 0.07, Math.sin(a) * 0.07, 0); f.add(pe); }
          const ce = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), std(0xd96b7a, 0.6)); f.add(ce);
          f.position.set(pt.x + (rnd() - .5) * 0.35, pt.y + (rnd() - .5) * 0.35, pt.z + (rnd() - .3) * 0.3); f.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); f.scale.setScalar(0.8 + rnd() * 0.9); g.add(f);
        }
      });
    } else if (kind === 'soil') {
      const m = blob(1.7, 0.55, 1.25, 0x2f241b, 0.12, 4); m.position.y = -0.05; g.add(m);
      const m2 = blob(1.0, 0.4, 0.8, 0x3a2c21, 0.15, 5); m2.position.set(-1.0, 0.0, 0.5); g.add(m2);
      const green = std(0x7a9a55, 0.7), leaf = std(0x6d8f4a, 0.7), tul = std(0xf6f1e8, 0.6), tulp = std(0xe8c6d0, 0.6);
      const stems = [[-1.2, 0.2, 0.2, -1.5, 3.6], [-0.9, 0.3, -0.3, -0.3, 4.4], [1.2, 0.2, 0.0, 1.9, 3.2], [1.5, 0.15, -0.3, 2.3, 4.1]];
      stems.forEach(([x0, y0, z0, x1, h], i) => {
        g.add(tube([[x0, y0, z0], [x0 + (x1 - x0) * 0.3, h * 0.4, z0 - 0.1], [x1, h, z0 - 0.2]], 0.03, green, 30));
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), i % 2 ? tul : tulp); fl.scale.set(0.9, 1.4, 0.9); fl.position.set(x1, h + 0.12, z0 - 0.2); fl.rotation.z = (i % 2 ? -1 : 1) * 0.5; g.add(fl);
        for (let k = 0; k < 2; k++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), leaf); lf.scale.set(0.35, 2.6, 0.12); lf.position.set(x0 + (x1 - x0) * (0.2 + k * 0.2) + (k ? .12 : -.12), h * (0.28 + k * 0.2), z0); lf.rotation.z = (k ? -1 : 1) * 0.6; g.add(lf); }
      });
      for (let i = 0; i < 24; i++) { const b = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.8 + rnd() * 0.9, 5), leaf); const a = rnd() * Math.PI * 2, r = 0.4 + rnd() * 1.4; b.position.set(Math.cos(a) * r, 0.3 + 0.4, Math.sin(a) * r * 0.6); b.rotation.set((rnd() - .5) * 0.5, 0, (rnd() - .5) * 0.8); g.add(b); }
    }
  }

  resize(w, h) { this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }

  render() {
    const v = this.view;
    this.pivot.position.y = v.y; this.pivot.scale.setScalar(v.s);
    this.bottle.rotation.set(v.rx, v.ry, 0);
    this.renderer.render(this.scene, this.camera);
  }

  // live, mouse-reactive hero: floats gently, follows the pointer, drag to spin
  start({ baseRy = 0.45, follow = true, baseY = 0, intro = false, scrollMotion = false } = {}) {
    const el = this.canvas.parentElement || this.canvas;
    const fit = () => { const r = el.getBoundingClientRect(); if (r.width && r.height) this.resize(r.width, r.height); };
    new ResizeObserver(fit).observe(el); fit();
    const m = { x: 0, y: 0, tx: 0, ty: 0 };
    addEventListener('pointermove', e => { m.tx = (e.clientX / innerWidth - .5) * 2; m.ty = (e.clientY / innerHeight - .5) * 2; });
    let drag = false, lx = 0, spin = 0, vel = 0;
    this.canvas.style.pointerEvents = 'auto'; this.canvas.style.cursor = 'grab'; this.canvas.style.touchAction = 'pan-y';
    this.canvas.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; this.canvas.setPointerCapture(e.pointerId); this.canvas.style.cursor = 'grabbing'; });
    addEventListener('pointerup', () => { drag = false; this.canvas.style.cursor = 'grab'; });
    addEventListener('pointermove', e => { if (drag) { vel = (e.clientX - lx) * 0.012; spin += vel; lx = e.clientX; } });
    let last = performance.now(); const t0 = last;
    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.25); last = now; const k = 1 - Math.exp(-dt * 4.5), t = (now - t0) / 1000;
      m.x += (m.tx - m.x) * k; m.y += (m.ty - m.y) * k;
      const e = intro ? Math.min(1, Math.max(0, (t - 0.2) / 2.0)) : 1, ease = 1 - Math.pow(1 - e, 3);
      const sy = scrollMotion ? Math.min(scrollY, innerHeight * 1.2) : 0;
      this.view.ry = baseRy + spin + (follow ? m.x * 0.5 : 0) + Math.sin(t * 0.5) * 0.06 - (1 - ease) * Math.PI * 1.6 + sy * 0.004;
      this.view.rx = follow ? m.y * 0.1 : 0;
      this.view.y = baseY + Math.sin(t * 1.1) * 0.07 - (1 - ease) * 1.2 + sy * 0.0035;
      this.view.s = 0.72 + 0.28 * ease;
      this.render(); requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  dispose() { this.renderer.dispose(); this.renderer.forceContextLoss?.(); }
}

// Render transparent PNG stills of the bottle at different angles (for cards, frames, etc.)
export async function makeStills(views, w = 640, h = 960, decor = null, product = 'iconic') {
  const c = document.createElement('canvas');
  const s = new Studio(c, { preserve: true, pixelRatio: 1, dist: decor ? 15.5 : 12.6, product });
  if (decor) s.addDecor(decor);
  s.resize(w, h); await s.ready;
  const out = views.map(v => { Object.assign(s.view, { ry: 0.4, rx: 0, y: decor ? -1.1 : 0, s: 1 }, v); s.render(); return c.toDataURL('image/png'); });
  s.dispose(); return out;
}

export function applyStills(iconic, vento) {
  document.querySelectorAll('img[data-still]').forEach(img => {
    const set = (img.dataset.p === 'v' && vento) ? vento : iconic;
    img.src = set[+img.dataset.still] || set[0];
  });
}
