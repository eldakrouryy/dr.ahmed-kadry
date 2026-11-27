/* ------------------------------------------------------------------
   Procedural 3D typodont (upper + lower jaws) — three.js
   Units ≈ millimetres. 7 teeth per side per jaw in anatomical order.
   setProgress(p): 0 = spaced, uneven, rotated teeth · 1 = aligned arch.
   Braces (brackets + ligatures + wire) appear, pull teeth into place, then come off.
------------------------------------------------------------------- */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { ParametricGeometry } from "three/examples/jsm/geometries/ParametricGeometry.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// w: mesiodistal width · h: crown height · d: labiolingual depth
const UP = [
  { w: 8.6, h: 10.6, d: 7.2, k: "inc" }, { w: 6.6, h: 9.2, d: 6.4, k: "inc" }, { w: 7.7, h: 10.4, d: 8.0, k: "can" },
  { w: 7.0, h: 8.4, d: 9.0, k: "pm" }, { w: 6.6, h: 7.8, d: 9.0, k: "pm" }, { w: 10.2, h: 7.2, d: 11, k: "mol" },
];
const LO = [
  { w: 5.4, h: 8.8, d: 6.0, k: "inc" }, { w: 5.9, h: 9.2, d: 6.2, k: "inc" }, { w: 6.9, h: 10.4, d: 7.6, k: "can" },
  { w: 7.0, h: 8.4, d: 8.0, k: "pm" }, { w: 7.1, h: 8.0, d: 8.4, k: "pm" }, { w: 11, h: 7.2, d: 10.4, k: "mol" },
];
// malocclusion per tooth: [extra arch gap before tooth (mm), vertical (+ toward gum), labial(+)/lingual(-), rotation° about long axis, tip°]
const MAL = {
  UR: [[1.3, -0.9, 0.2, -9, 3], [1.1, 1.9, -1.3, 16, -5], [0.9, 2.6, 1.6, -12, 6], [0.6, -0.7, 0, 7, -2], [0.5, 0.6, 0, -5, 0], [0.3, 0, 0, 0, 0]],
  UL: [[1.3, 0.7, -0.3, 11, -3], [1.2, -1.5, 1.0, -17, 5], [0.9, 1.9, 1.3, 10, -5], [0.6, 0.9, 0, -6, 2], [0.5, -0.5, 0, 4, 0], [0.3, 0, 0, 0, 0]],
  LR: [[0.9, 1.1, -0.4, 10, -2], [0.8, -1.2, 0.8, -14, 4], [0.7, 1.4, 1.0, 9, -3], [0.5, -0.6, 0, -6, 0], [0.4, 0.5, 0, 4, 0], [0.2, 0, 0, 0, 0]],
  LL: [[0.9, -0.8, 0.5, -11, 3], [0.8, 1.3, -0.9, 13, -4], [0.7, -1.1, 0.9, -8, 3], [0.5, 0.7, 0, 5, 0], [0.4, -0.4, 0, -3, 0], [0.2, 0, 0, 0, 0]],
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const D2R = Math.PI / 180;

/* crown profile: s = 0 (cervical) → 1 (incisal/occlusal) */
function profile(k, s) {
  let pw = 0.8 + 0.2 * Math.sin(Math.min(1, s / 0.5) * Math.PI / 2);
  let pd = 1;
  if (k === "inc") pd = 1 - 0.6 * Math.pow(s, 1.35);
  if (k === "can") { pd = 1 - 0.3 * s; if (s > 0.7) pw *= 1 - 0.45 * Math.pow((s - 0.7) / 0.3, 1.8); }
  if (k === "pm") pd = 1 - 0.08 * s;
  const cs = k === "inc" ? 0.955 : k === "can" ? 0.9 : 0.8;
  if (s > cs) {
    const q = (s - cs) / (1 - cs), r = Math.sqrt(Math.max(0, 1 - q * q));
    if (k === "inc") { pw *= Math.pow(r, 0.3); pd *= Math.pow(r, 0.55); } else { pw *= r; pd *= r; }
  }
  return [pw, pd];
}
function toothGeometry({ w, h, d, k }) {
  const n = k === "inc" ? 2.7 : k === "can" ? 2.3 : k === "pm" ? 2.5 : 2.7;
  const root = 3;
  const g = new ParametricGeometry((u, v, t) => {
    const th = u * Math.PI * 2;
    const y = -root + v * (h + root);
    const s = clamp(y / h);
    const [pw, pd] = profile(k, s);
    const rootTaper = y < 0 ? 1 - 0.25 * (-y / root) : 1;
    const c = Math.cos(th), sn = Math.sin(th);
    let x = (w / 2) * pw * rootTaper * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
    let z = (d / 2) * pd * rootTaper * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n);
    // occlusal anatomy for posteriors: shallow central fossa
    if ((k === "pm" || k === "mol") && s > 0.86) { const q = (s - 0.86) / 0.14; x *= 1 + 0.04 * q; }
    // labial convexity (front face slightly bulged mid-crown)
    if (z > 0) z *= 1 + 0.12 * Math.sin(s * Math.PI) * Math.pow(Math.abs(Math.sin(th)), 2);
    t.set(x, y, z);
  }, 30, 28);
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3);
  const cerv = new THREE.Color("#ead9bd"), body = new THREE.Color("#f7f3ea"), edge = new THREE.Color("#dfe5ec"), tmp = new THREE.Color();
  const cusps = k === "mol" ? [[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]] : k === "pm" ? [[0, -0.5], [0, 0.5]] : [];
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const s = clamp(y / h);
    // occlusal anatomy: cusps rise, central fossa dips
    if (cusps.length && s > 0.78) {
      const nx = x / (w / 2), nz = z / (d / 2), q = (s - 0.78) / 0.22;
      let bump = -0.35;
      for (const [cx, cz] of cusps) bump = Math.max(bump, 0.95 * Math.exp(-((nx - cx) ** 2 + (nz - cz) ** 2) / 0.09) - 0.35);
      y += bump * q * (k === "mol" ? 1.1 : 0.9);
      pos.setY(i, y);
    }
    // enamel: warmer at the neck, brighter body, slightly translucent incisal edge on front teeth
    tmp.copy(cerv).lerp(body, clamp(s / 0.45));
    if ((k === "inc" || k === "can") && s > 0.78) tmp.lerp(edge, clamp((s - 0.78) / 0.22) * 0.75);
    if (y < 0) tmp.copy(cerv);
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/* dental arch: z = -c·|x|^p (front at z = 0), arc-length sampling */
function makeArch(c, p, sx = 1) {
  const pts = []; let L = 0, px = 0, pz = 0;
  for (let x = 0; x <= 40; x += 0.05) { const z = -c * Math.pow(x, p); L += Math.hypot(x - px, z - pz); pts.push([x * sx, z, L]); px = x; pz = z; }
  return (len) => {
    let i = pts.findIndex((q) => q[2] >= len); if (i < 1) i = 1; if (i < 0) i = pts.length - 1;
    const [x, z] = pts[i], [x0, z0] = pts[i - 1];
    const tx = x - x0, tz = z - z0, m = Math.hypot(tx, tz) || 1;
    return { x, z, tx: tx / m, tz: tz / m };
  };
}

function radialTexture(inner = "rgba(20,30,60,.22)") {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"); const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, inner); r.addColorStop(1, "rgba(20,30,60,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createJaw(container, { onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  const small = Math.min(innerWidth, innerHeight) < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !small;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(26, 1, 1, 500);
  camera.position.set(0, 10, 175);
  camera.lookAt(0, -1, -6);

  // lights
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8dcef, 0.55));
  const key = new THREE.DirectionalLight(0xfff6ea, 2.2);
  key.position.set(30, 55, 70); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 4; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -45, right: 45, top: 40, bottom: -40, near: 10, far: 220 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xc9d6ff, 0.9); rim.position.set(-50, 20, -40); scene.add(rim);
  const fill = new THREE.PointLight(0xffe8d6, 600, 0, 2); fill.position.set(-25, -10, 45); scene.add(fill);

  // materials
  const toothMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, color: new THREE.Color("#f2ead9"), roughness: 0.28, clearcoat: 0.9, clearcoatRoughness: 0.22, sheen: 0.4, sheenRoughness: 0.5, sheenColor: new THREE.Color("#fffaf0"), specularIntensity: 0.6 });
  const gumMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#d9878c"), roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.3, sheen: 0.6, sheenColor: new THREE.Color("#ffc2c4"), side: THREE.DoubleSide });
  const metal = new THREE.MeshStandardMaterial({ color: new THREE.Color("#dfe3ea"), metalness: 1, roughness: 0.2, transparent: true });
  const lig = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#d8b77a"), roughness: 0.35, clearcoat: 0.6, transparent: true });
  const mouth = new THREE.MeshStandardMaterial({ color: new THREE.Color("#c97a82"), roughness: 0.6 });

  const model = new THREE.Group(); scene.add(model);
  const jaws = new THREE.Group(); model.add(jaws);

  // dark oral cavity, visible only through gaps
  const back = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), mouth);
  back.scale.set(26, 11, 12); back.position.set(0, 1, -22); jaws.add(back);

  const teeth = []; // { group, ideal:{x,y,z,yaw}, tan, nrm, mal, upper, bracket }
  const bracketGeo = new RoundedBoxGeometry(3.0, 2.5, 1.1, 2, 0.35);
  const tubeGeo = new RoundedBoxGeometry(3.6, 2.0, 1.3, 2, 0.4);
  const ligGeo = new THREE.TorusGeometry(1.15, 0.26, 10, 24);

  function buildJaw(defs, upper) {
    const arch = upper ? makeArch(0.032, 1.92) : makeArch(0.036, 1.92, 0.96);
    const zOff = upper ? 0 : -2.4;
    const occ = upper ? 0 : 1.8; // overbite: lower incisal edges sit behind/above upper edges
    const sides = upper ? ["UR", "UL"] : ["LR", "LL"];
    sides.forEach((side, si) => {
      const sgn = si === 0 ? 1 : -1;
      let s = 0.1;
      defs.forEach((t, i) => {
        const c = arch(s + t.w * 0.47); s += t.w * 0.94;
        const x = c.x * sgn, z = c.z + zOff;
        const tan = new THREE.Vector3(c.tx * sgn, 0, c.tz).normalize();       // along arch, away from midline
        const out = new THREE.Vector3(-sgn * c.tz, 0, c.tx).normalize();      // labial (outward) direction
        const yaw = Math.atan2(out.x, out.z);
        const spee = i * 0.28;
        const y = upper ? occ + spee + t.h : occ - spee - t.h;
        const g = new THREE.Group();
        const mesh = new THREE.Mesh(toothGeometry(t), toothMat);
        mesh.castShadow = mesh.receiveShadow = true;
        if (upper) mesh.rotation.z = Math.PI; // crown points down
        g.add(mesh);
        // bracket at mid-crown on labial surface
        const [, pdMid] = profile(t.k, 0.5);
        const by = upper ? -t.h * 0.5 : t.h * 0.5;
        const bz = (t.d / 2) * pdMid * 1.06 + 0.45;
        const br = new THREE.Group();
        if (i < 6) {
          const box = new THREE.Mesh(i === 5 ? tubeGeo : bracketGeo, metal); box.castShadow = true; br.add(box);
          if (i < 5) { const ring = new THREE.Mesh(ligGeo, lig); ring.position.z = 0.15; br.add(ring); }
        }
        br.position.set(0, by, bz);
        g.add(br);
        jaws.add(g);
        teeth.push({ g, br, i, upper, slot: new THREE.Vector3(0, by, bz + 0.6), ideal: new THREE.Vector3(x, y, z), yaw, tan, out, mal: MAL[side][i], gapSum: 0, side });
      });
    });
    // cumulative spacing per side: each tooth carries the gaps of all teeth nearer the midline
    sides.forEach((side) => {
      let acc = 0;
      teeth.filter((t) => t.side === side).forEach((t) => { acc += t.mal[0]; t.gapSum = acc; });
    });
    // gum ribbon following the ideal arch with scalloped cervical line
    const list = teeth.filter((t) => t.upper === upper);
    const R = list.filter((t) => t.side === sides[0]), Lft = list.filter((t) => t.side === sides[1]);
    const ordered = [...Lft.slice().reverse(), ...R];
    const centers = ordered.map((t) => t.ideal), defsOrd = [...defs.slice().reverse(), ...defs];
    const dir = upper ? 1 : -1;
    const gum = new ParametricGeometry((u, v, target) => {
      const n = ordered.length, f = -0.75 + u * (n - 1 + 1.5);
      const i = Math.max(0, Math.min(n - 2, Math.floor(f))), q = f - i, qc = clamp(q);
      const a = centers[i], b = centers[i + 1];
      const x = a.x + (b.x - a.x) * q, z = a.z + (b.z - a.z) * q;
      const da = defsOrd[i], db = defsOrd[i + 1];
      const d = da.d + (db.d - da.d) * qc;
      const ta = ordered[i], tb = ordered[i + 1];
      const ox = ta.out.x + (tb.out.x - ta.out.x) * qc, oz = ta.out.z + (tb.out.z - ta.out.z) * qc, om = Math.hypot(ox, oz) || 1;
      const pap = q < 0 || q > 1 ? 1 : Math.pow(Math.sin(q * Math.PI), 3); // papilla between teeth; ends fully covered
      const margin = a.y + (b.y - a.y) * qc - dir * (0.25 + 3.1 * pap);     // scalloped gum margin
      const edge = occ + dir * 18;                                        // smooth outer edge of the gum
      const cerv = margin + (edge - margin) * v;
      const yy = cerv;
      const bulge = 0.7 * Math.sin(v * Math.PI) - 2.2 * Math.pow(Math.max(0, (v - 0.75) / 0.25), 2);
      const r = (d / 2) * 0.97 + 0.35 + bulge;
      target.set(x + (ox / om) * r, yy, z + (oz / om) * r);
    }, 200, 18);
    gum.computeVertexNormals();
    const gm = new THREE.Mesh(gum, gumMat); gm.receiveShadow = true; gm.castShadow = true;
    jaws.add(gm);
  }
  buildJaw(UP, true);
  buildJaw(LO, false);

  // soft contact shadow
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(120, 70), new THREE.MeshBasicMaterial({ map: radialTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, -24, -10); model.add(shadow);

  // wires
  const wires = { true: null, false: null };
  const wireMat = metal;
  function rebuildWire(upper, draw, opacity) {
    if (wires[upper]) { jaws.remove(wires[upper]); wires[upper].geometry.dispose(); wires[upper] = null; }
    if (draw <= 0.001 || opacity <= 0.01) return;
    const pts = teeth.filter((t) => t.upper === upper && t.i < 6).map((t) => t.slot.clone().applyMatrix4(t.g.matrix)).sort((a, b) => a.x - b.x);
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const geo = new THREE.TubeGeometry(curve, 160, 0.32, 6, false);
    geo.setDrawRange(0, Math.floor(geo.index.count * draw / 6) * 6);
    const m = new THREE.Mesh(geo, wireMat); m.castShadow = true;
    wires[upper] = m; jaws.add(m);
  }

  const white0 = new THREE.Color("#eee2cc"), white1 = new THREE.Color("#ffffff");
  let prog = 0, mx = 0, my = 0, tmx = 0, tmy = 0, needs = true, visible = true, raf = 0;
  const q = new THREE.Quaternion(), e = new THREE.Euler();

  function pose(p) {
    const k = ease(seg(p, 0.3, 0.8)), inv = 1 - k;
    const bs = ease(seg(p, 0.1, 0.24)) * (1 - ease(seg(p, 0.82, 0.9)));
    for (const t of teeth) {
      const [, vy, ln, rot, tip] = t.mal;
      const pos = t.ideal.clone()
        .addScaledVector(t.tan, t.gapSum * inv)
        .addScaledVector(t.out, ln * inv);
      pos.y += (t.upper ? vy : -vy) * inv;
      t.g.position.copy(pos);
      e.set(0, t.yaw + rot * D2R * inv, tip * D2R * inv, "YXZ");
      t.g.quaternion.setFromEuler(e);
      t.g.updateMatrix();
      t.br.scale.setScalar(Math.max(0.0001, bs * (0.6 + 0.4 * ease(seg(p, 0.1 + t.i * 0.012, 0.2 + t.i * 0.012)))));
    }
    metal.opacity = lig.opacity = 1;
    const draw = ease(seg(p, 0.16, 0.3));
    rebuildWire(true, draw, bs); rebuildWire(false, draw, bs);
    toothMat.color.copy(white0).lerp(white1, ease(seg(p, 0.75, 1)));
  }

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + "px"; renderer.domElement.style.height = h + "px";
    camera.aspect = w / h;
    const dist = camera.position.length();
    const visH = 2 * dist * Math.tan((camera.fov * D2R) / 2), visW = visH * camera.aspect;
    model.position.set(0, -1.5, 0);
    model.scale.setScalar(Math.min(1.15, (visW * 0.94) / 96, (visH * 0.94) / 62));
    camera.updateProjectionMatrix();
    kick();
  }

  let lastTurn = null;
  function frame() {
    raf = 0;
    if (!visible) return;
    mx += (tmx - mx) * 0.08; my += (tmy - my) * 0.08;
    const turn = 0.22 * (1 - ease(seg(prog, 0, 0.35)));
    jaws.rotation.set(0.1 + my * 0.08, turn + mx * 0.16, 0);
    renderer.render(scene, camera);
    const moving = Math.abs(tmx - mx) > 0.002 || Math.abs(tmy - my) > 0.002 || lastTurn !== turn;
    lastTurn = turn;
    if (moving) kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  const onMove = (ev) => { if (!visible) return; tmx = (ev.clientX / innerWidth - 0.5) * 2; tmy = (ev.clientY / innerHeight - 0.5) * 2; kick(); };
  addEventListener("pointermove", onMove, { passive: true });
  const ro = new ResizeObserver(resize); ro.observe(container);
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }, { threshold: 0 });
  io.observe(container);
  resize(); pose(0); kick();
  if (import.meta.env?.DEV) window.__jaw = { scene, jaws, camera, THREE, pose: (p) => { prog = p; pose(p); kick(); } };
  onReady?.();

  const api = {
    setProgress(p) { if (Math.abs(p - prog) < 0.0005) return; prog = p; pose(p); kick(); },
    shot(w, h) { const ow = container.clientWidth, oh = container.clientHeight; renderer.setPixelRatio(1); renderer.setSize(w, h, false); camera.aspect = w / h; const dd = camera.position.length(); const vh = 2 * dd * Math.tan((camera.fov * D2R) / 2); model.scale.setScalar(Math.min(1.15, (vh * w / h * 0.94) / 96, (vh * 0.94) / 62)); camera.updateProjectionMatrix(); jaws.rotation.set(0.1, 0.22, 0); renderer.render(scene, camera); const url = renderer.domElement.toDataURL("image/webp", 0.9); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setSize(ow, oh, false); resize(); kick(); return url; },
    /** Offscreen still at progress p (used to pre-render the phone frame sequence). */
    frame(w, h, p, zoom = 1, ox = 0) {
      pose(p);
      renderer.setPixelRatio(1); renderer.setSize(w, h, false); camera.aspect = w / h;
      const dd = camera.position.length(), vh = 2 * dd * Math.tan((camera.fov * D2R) / 2);
      model.scale.setScalar(Math.min(1.15, (vh * w / h * 0.94) / 96, (vh * 0.94) / 62) * zoom);
      model.position.set(ox, -1.5, 0);
      camera.updateProjectionMatrix();
      jaws.rotation.set(0.1, 0.22 * (1 - ease(seg(p, 0, 0.35))), 0);
      renderer.render(scene, camera);
      const url = renderer.domElement.toDataURL("image/webp", 0.8);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); resize(); pose(prog); kick();
      return url;
    },
    dispose() {
      cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); ro.disconnect(); io.disconnect();
      scene.traverse((o) => { o.geometry?.dispose?.(); });
      [toothMat, gumMat, metal, lig, mouth].forEach((m) => m.dispose());
      pmrem.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
  if (import.meta.env?.DEV) window.__jawApi = api;
  return api;
}
