import { useMemo, useRef, useState, useEffect } from "react";
import { Link } from "react-router";
import { useScroll, useMotionValueEvent, useReducedMotion } from "motion/react";
import { wa } from "../data/site.js";
import { Icon } from "./ui.jsx";

/* ------------------------------------------------------------------
   Occlusal (top-down) view of the upper arch — 14 teeth in anatomical
   order: central, lateral, canine, 1st/2nd premolar, 1st/2nd molar.
   Crowded → plan → braces → aligned, driven by scroll progress.
------------------------------------------------------------------- */
const VB = { w: 640, h: 520 };
const CX = 320, TOP = 74, H = 190, D = 300, P = 2.3;
const W = [56, 44, 49, 45, 43, 67, 61];          // mesiodistal width (along arch)
const DP = [37, 34, 47, 54, 54, 70, 66];         // buccolingual depth
const KIND = ["inc", "inc", "can", "pm", "pm", "mol", "mol"];
// crowding per side: [tangent shift, inward normal shift, rotation°]
const CROWD = {
  R: [[-3, -5, -11], [-9, 15, 24], [-11, -19, -16], [-4, 6, 9], [-2, -2, -5], [0, 1, 3], [0, 0, 0]],
  L: [[-2, -2, 8], [-7, 12, -20], [-9, -16, 13], [-3, 5, -7], [-1, -1, 4], [0, 1, -2], [0, 0, 0]],
};

const yAt = (x) => TOP + D * Math.pow(Math.abs(x) / H, P);
function archLayout() {
  // sample right half, arc length → position + tangent
  const pts = []; let L = 0, px = 0, py = yAt(0);
  for (let x = 0; x <= 260; x += 0.25) { const y = yAt(x); L += Math.hypot(x - px, y - py); pts.push([x, y, L]); px = x; py = y; }
  const at = (len) => { const k = pts.findIndex((p) => p[2] >= len); const [x, y] = pts[Math.max(1, k)]; const [x0, y0] = pts[Math.max(0, k - 1)]; const a = Math.atan2(y - y0, x - x0); return { x: CX + x, y, a }; };
  const out = []; let s = 1;
  W.forEach((w, i) => { const c = at(s + w / 2); out.push({ i, w, d: DP[i], kind: KIND[i], ...c }); s += w + 1.5; });
  out.end = s + 6; out.pts = pts;
  return out;
}

function toothPath(w, d, kind) {
  const hw = w / 2, hd = d / 2; // local: x along arch, +y = lingual (inside)
  if (kind === "inc") return `M${-hw},${-hd * 0.35} C${-hw},${-hd * 1.15} ${hw},${-hd * 1.15} ${hw},${-hd * 0.35} C${hw},${hd * 0.25} ${hw * 0.3},${hd} 0,${hd} C${-hw * 0.3},${hd} ${-hw},${hd * 0.25} ${-hw},${-hd * 0.35}Z`;
  if (kind === "can") return `M0,${-hd} C${hw * 0.75},${-hd} ${hw},${-hd * 0.35} ${hw},${hd * 0.05} C${hw},${hd * 0.6} ${hw * 0.45},${hd} 0,${hd} C${-hw * 0.45},${hd} ${-hw},${hd * 0.6} ${-hw},${hd * 0.05} C${-hw},${-hd * 0.35} ${-hw * 0.75},${-hd} 0,${-hd}Z`;
  const r = kind === "mol" ? 0.34 : 0.42;
  const rx = w * r, ry = d * r;
  return `M${-hw + rx},${-hd} L${hw - rx},${-hd} Q${hw},${-hd} ${hw},${-hd + ry} L${hw},${hd - ry} Q${hw},${hd} ${hw - rx},${hd} L${-hw + rx},${hd} Q${-hw},${hd} ${-hw},${hd - ry} L${-hw},${-hd + ry} Q${-hw},${-hd} ${-hw + rx},${-hd}Z`;
}
function grooves(w, d, kind) {
  const hw = w / 2, hd = d / 2;
  if (kind === "inc") return `M${-hw * 0.4},${hd * 0.35} Q0,${hd * 0.15} ${hw * 0.4},${hd * 0.35}`;
  if (kind === "can") return `M0,${-hd * 0.55} L0,${hd * 0.45}`;
  if (kind === "pm") return `M${-hw * 0.45},${-hd * 0.04} Q0,${hd * 0.12} ${hw * 0.45},${-hd * 0.04}`;
  return `M${-hw * 0.5},${-hd * 0.1} Q0,${hd * 0.06} ${hw * 0.5},${-hd * 0.12} M${-hw * 0.05},${-hd * 0.5} Q${hw * 0.08},0 ${-hw * 0.02},${hd * 0.5}`;
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const deg = (r) => (r * 180) / Math.PI;

function place(t, off, inv) {
  // returns world (right-side frame) transform for tooth t with crowding factor inv
  const ca = Math.cos(t.a), sa = Math.sin(t.a);
  const [ts, ns, rot] = off;
  const x = t.x + (ts * ca - ns * sa) * inv;
  const y = t.y + (ts * sa + ns * ca) * inv;
  return { x, y, r: deg(t.a) + rot * inv };
}
const tf = (q) => `translate(${q.x.toFixed(2)} ${q.y.toFixed(2)}) rotate(${q.r.toFixed(2)})`;
const toLocal = (q, lx, ly) => { const r = (q.r * Math.PI) / 180; return [q.x + lx * Math.cos(r) - ly * Math.sin(r), q.y + lx * Math.sin(r) + ly * Math.cos(r)]; };

const STEPS = [
  { k: "01 — BEFORE", h: "هكذا يبدو التزاحم", p: "أسنان متداخلة، ناب بارز للخارج، وقاطع انزاح للداخل. هذا هو المنظر من الأعلى — وهكذا يبدأ كثير من مرضانا البالغين." },
  { k: "02 — PLAN", h: "خطة قبل أي حركة", p: "صور وأشعة وقياسات تحدد المكان المثالي لكل سن على القوس. الخط الذهبي هو خطتك — مكتوبة وواضحة قبل أن نبدأ." },
  { k: "03 — BRACES", h: "قوى هادئة وحركة محسوبة", p: "الحاصرات والسلك يوجّهان كل سن إلى موضعه بقوى خفيفة ومدروسة، مع زيارات متابعة قصيرة ومنظمة." },
  { k: "04 — RESULT", h: "قوس متناسق وابتسامة تدوم", p: "اصطفاف متوازن وعضّة صحيحة — والمثبّت يحفظ النتيجة مدى الحياة." },
];

export default function SmileStory() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const teeth = useMemo(archLayout, []);
  const [step, setStep] = useState(0);
  const els = useRef({ R: [], L: [], br: { R: [], L: [] } });
  const wireR = useRef(), wireL = useRef(), plan = useRef(), ghosts = useRef(), notes = useRef(), glow = useRef(), dots = useRef([]);

  const archD = useMemo(() => {
    const r = teeth.pts.filter((p, i) => p[2] <= teeth.end && i % 12 === 0).map(([x, y]) => [x, y]);
    const all = [...r.slice(1).reverse().map(([x, y]) => [CX - x, y]), ...r.map(([x, y]) => [CX + x, y])];
    return "M" + all.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L");
  }, [teeth]);

  const apply = (p) => {
    const k = ease(seg(p, 0.55, 0.82)), inv = 1 - k;
    const brO = seg(p, 0.48, 0.55) * (1 - seg(p, 0.84, 0.9));
    const wpts = { R: [], L: [] };
    ["R", "L"].forEach((side) => teeth.forEach((t, i) => {
      const q = place(t, CROWD[side][i], inv);
      els.current[side][i]?.setAttribute("transform", tf(q));
      const b = els.current.br[side][i];
      if (b) {
        const pop = 0.4 + 0.6 * ease(seg(p, 0.48 + i * 0.008, 0.55 + i * 0.008));
        b.setAttribute("transform", `${tf(q)} translate(0 ${(-t.d / 2 + 5).toFixed(1)}) scale(${pop.toFixed(3)})`);
      }
      wpts[side].push(toLocal(q, 0, -t.d / 2 + 5));
    }));
    const line = (arr) => arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L");
    // wire: from left molar through midline to right molar (left side mirrored in its own group)
    const [rx, ry] = wpts.R[0], [lx, ly] = wpts.L[0];
    const mx = (rx + VB.w - lx) / 2, my = (ry + ly) / 2;
    wireR.current?.setAttribute("d", "M" + line([[mx, my], ...wpts.R]));
    wireL.current?.setAttribute("d", "M" + line([[VB.w - mx, my], ...wpts.L]));
    const wdraw = seg(p, 0.52, 0.6);
    [wireR, wireL].forEach((w) => { if (w.current) { w.current.style.strokeDashoffset = 1 - wdraw; w.current.style.opacity = brO; } });
    document.querySelectorAll(".st-br").forEach((g) => (g.style.opacity = brO));
    if (plan.current) { plan.current.style.strokeDashoffset = 1 - ease(seg(p, 0.25, 0.4)); plan.current.style.opacity = 1 - seg(p, 0.8, 0.88) * 0.85; }
    if (ghosts.current) ghosts.current.style.opacity = seg(p, 0.3, 0.4) * (1 - seg(p, 0.55, 0.64));
    if (notes.current) notes.current.style.opacity = 1 - seg(p, 0.16, 0.24);
    if (glow.current) { const g = seg(p, 0.86, 1); glow.current.style.opacity = g; glow.current.setAttribute("transform", `translate(${CX} 250) scale(${(0.9 + g * 0.1).toFixed(3)})`); }
    dots.current.forEach((d, i) => { if (d) d.style.transform = `scaleX(${seg(p, i * 0.25, (i + 1) * 0.25)})`; });
    const s = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.8 ? 2 : 3;
    setStep((cur) => (cur === s ? cur : s));
  };

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => apply(reduce ? (v < 0.5 ? 0 : 1) : v));
  useEffect(() => { apply(scrollYProgress.get()); }, []); // eslint-disable-line

  const q0 = (side, i) => place(teeth[i], CROWD[side][i], 1);
  const canR = q0("R", 2), latL = q0("L", 1);

  const side = (s) => (
    <g key={s} transform={s === "L" ? `translate(${VB.w} 0) scale(-1 1)` : undefined}>
      {teeth.map((t, i) => (
        <g key={i} ref={(el) => (els.current[s][i] = el)} transform={tf(q0(s, i))} filter="url(#tsh)">
          <path d={toothPath(t.w, t.d, t.kind)} fill="url(#porc)" stroke="oklch(0.62 0.03 75 / .55)" strokeWidth="0.8" />
          <path d={grooves(t.w, t.d, t.kind)} fill="none" stroke="oklch(0.6 0.035 70 / .55)" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ))}
      <path ref={s === "R" ? wireR : wireL} pathLength="1" strokeDasharray="1" strokeDashoffset="1" fill="none" stroke="oklch(0.9 0.03 85)" strokeWidth="1.8" style={{ opacity: 0 }} />
      <g className="st-br" style={{ opacity: 0 }}>
        {teeth.map((t, i) => (
          <g key={i} ref={(el) => (els.current.br[s][i] = el)} transform={`${tf(q0(s, i))} translate(0 ${-t.d / 2 + 5})`}>
            {t.kind === "mol"
              ? <rect x="-8" y="-4" width="16" height="8" rx="2" fill="url(#steel)" />
              : <><rect x="-6.5" y="-5" width="13" height="10" rx="2.2" fill="url(#steel)" /><rect x="-7.5" y="-1" width="15" height="2" fill="oklch(0.45 0.03 260 / .6)" /></>}
          </g>
        ))}
      </g>
    </g>
  );

  return (
    <section className="story dark-2" id="story" ref={ref} aria-label="قصة الابتسامة: من التزاحم إلى الاصطفاف">
      <div className="story-pin">
        <div className="container story-grid">
          <div>
            <div className="story-dots" aria-hidden="true">{STEPS.map((_, i) => <i key={i}><b ref={(el) => (dots.current[i] = el)} style={{ transform: "scaleX(0)" }} /></i>)}</div>
            <div className="story-txt">
              {STEPS.map((st, i) => (
                <div key={i} className={`story-step${step === i ? " on" : step > i ? " past" : ""}`} aria-hidden={step !== i}>
                  <span className="story-num">{st.k}</span>
                  <h3>{st.h}</h3>
                  <p>{st.p}</p>
                  {i === 3 && (
                    <div className="actions mt5">
                      <a className="btn btn--champ" href={wa("مرحبًا د. أحمد، أرغب في معرفة خطة ابتسامتي.")} target="_blank" rel="noopener" tabIndex={step === 3 ? 0 : -1}><Icon.wa /> اعرف خطة ابتسامتك</a>
                      <Link className="btn btn--ghost" to="/results/" tabIndex={step === 3 ? 0 : -1}>حالات حقيقية</Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <svg className="story-svg" viewBox="70 36 500 430" role="img" aria-label="منظر علوي لقوس الأسنان العلوي: من التزاحم إلى الاصطفاف بالتقويم">
            <defs>
              <radialGradient id="porc" cx="42%" cy="38%" r="75%"><stop offset="0" stopColor="#fdfcf8" /><stop offset=".55" stopColor="#efe9dc" /><stop offset="1" stopColor="#cfc5b0" /></radialGradient>
              <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f6fa" /><stop offset=".5" stopColor="#b9c0cc" /><stop offset="1" stopColor="#8b93a3" /></linearGradient>
              <radialGradient id="glowG"><stop offset="0" stopColor="oklch(0.82 0.075 80 / .16)" /><stop offset="1" stopColor="oklch(0.82 0.075 80 / 0)" /></radialGradient>
              <filter id="tsh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#050a1c" floodOpacity=".55" /></filter>
            </defs>
            <g ref={glow} style={{ opacity: 0 }} transform={`translate(${CX} 300)`}><ellipse rx="230" ry="190" fill="url(#glowG)" /></g>
            {/* gum band */}
            <path d={archD} fill="none" stroke="oklch(0.5 0.08 12 / .22)" strokeWidth="70" strokeLinejoin="round" strokeLinecap="round" />
            {/* plan line */}
            <path ref={plan} d={archD} pathLength="1" strokeDasharray="1" strokeDashoffset="1" fill="none" stroke="oklch(0.86 0.08 82)" strokeWidth="1.6" transform="translate(0 -16)" />
            {/* ideal ghosts */}
            <g ref={ghosts} style={{ opacity: 0 }}>
              {["R", "L"].map((s) => (
                <g key={s} transform={s === "L" ? `translate(${VB.w} 0) scale(-1 1)` : undefined}>
                  {teeth.map((t, i) => <path key={i} d={toothPath(t.w, t.d, t.kind)} transform={tf(place(t, [0, 0, 0], 0))} fill="none" stroke="oklch(0.86 0.08 82)" strokeDasharray="3 3" strokeWidth="1.3" />)}
                </g>
              ))}
            </g>
            {side("L")}
            {side("R")}
            {/* annotations (step 1) */}
            <g ref={notes} fontFamily="IBM Plex Sans Arabic" fontSize="14" fill="oklch(0.9 0.03 85)">
              <circle cx={canR.x} cy={canR.y} r="26" fill="none" stroke="oklch(0.82 0.075 80)" strokeDasharray="3 4" />
              <path d={`M${canR.x + 26},${canR.y - 6} L${canR.x + 74},${canR.y - 40} L${canR.x + 120},${canR.y - 40}`} fill="none" stroke="oklch(0.82 0.075 80 / .7)" />
              <text x={canR.x + 122} y={canR.y - 46} textAnchor="end" direction="rtl">ناب بارز</text>
              <circle cx={VB.w - latL.x} cy={latL.y} r="22" fill="none" stroke="oklch(0.82 0.075 80)" strokeDasharray="3 4" />
              <path d={`M${VB.w - latL.x - 22},${latL.y + 4} L${VB.w - latL.x - 60},${latL.y + 40} L${VB.w - latL.x - 92},${latL.y + 40}`} fill="none" stroke="oklch(0.82 0.075 80 / .7)" />
              <text x={VB.w - latL.x - 60} y={latL.y + 62} textAnchor="middle" direction="rtl">قاطع للداخل</text>
            </g>
          </svg>
        </div>
        <div className="story-hint" aria-hidden="true">تابع التمرير<i /></div>
      </div>
    </section>
  );
}
