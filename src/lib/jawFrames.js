/* Phone/tablet version of the 3D jaw: a pre-rendered frame sequence of the same model
   (generated from jaw3d.js → api.frame), scrubbed by scroll. No WebGL, no shader compile:
   it reacts from the first scroll even on slow phones. */
const N = 36;
const src = (i) => `/assets/img/h3d/f${String(i).padStart(2, "0")}.webp`;
// coarse → fine, so any scroll position has a close frame early
const ORDER = (() => {
  const seen = new Set(), o = [];
  for (const step of [35, 7, 3, 1]) for (let i = 0; i < N; i += step) if (!seen.has(i)) { seen.add(i); o.push(i); }
  if (!seen.has(N - 1)) o.splice(1, 0, N - 1);
  return o;
})();

export function createFrames(container, { onReady } = {}) {
  const cv = document.createElement("canvas");
  cv.style.width = cv.style.height = "100%";
  const ctx = cv.getContext("2d");
  container.appendChild(cv);
  const imgs = new Array(N);
  let prog = 0, raf = 0, disposed = false, ready = false;

  const nearest = (i, dir) => { for (let k = i; k >= 0 && k < N; k += dir) if (imgs[k]?.ok) return k; return -1; };
  function draw() {
    raf = 0;
    const w = cv.width, h = cv.height; if (!w || !h) return;
    const f = prog * (N - 1), lo = Math.floor(f);
    let a = nearest(lo, -1), b = nearest(Math.min(N - 1, lo + 1), 1);
    if (a < 0) a = b; if (b < 0) b = a; if (a < 0) return;
    const t = b === a ? 0 : Math.min(1, Math.max(0, (f - a) / (b - a)));
    ctx.clearRect(0, 0, w, h);
    const im = imgs[a].img, s = Math.min(w / im.naturalWidth, h / im.naturalHeight);
    const dw = im.naturalWidth * s, dh = im.naturalHeight * s, dx = (w - dw) / 2, dy = (h - dh) / 2;
    ctx.globalAlpha = 1; ctx.drawImage(im, dx, dy, dw, dh);
    if (t > 0.01) { ctx.globalAlpha = t; ctx.drawImage(imgs[b].img, dx, dy, dw, dh); }
  }
  const kick = () => { if (!raf && !disposed) raf = requestAnimationFrame(draw); };
  function resize() {
    const r = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(container.clientWidth * r); cv.height = Math.round(container.clientHeight * r);
    kick();
  }
  const ro = new ResizeObserver(resize); ro.observe(container); resize();

  // load with limited parallelism, in coarse→fine order
  let next = 0;
  const pump = () => {
    if (disposed || next >= ORDER.length) return;
    const i = ORDER[next++], img = new Image();
    img.decoding = "async"; img.src = src(i);
    img.onload = () => {
      if (disposed) return;
      imgs[i] = { img, ok: true }; kick();
      if (!ready && imgs[0]?.ok) { ready = true; onReady?.(); }
      pump();
    };
    img.onerror = () => pump();
  };
  for (let k = 0; k < 4; k++) pump();

  return {
    setProgress(p) { prog = Math.min(1, Math.max(0, p)); kick(); },
    dispose() { disposed = true; cancelAnimationFrame(raf); ro.disconnect(); cv.remove(); },
  };
}
