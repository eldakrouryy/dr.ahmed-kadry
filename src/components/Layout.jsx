import { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import { Link, NavLink, useOutlet, useLocation } from "react-router";
import { m, AnimatePresence, MotionConfig, LazyMotion, useMotionValue, useSpring } from "motion/react";
const loadFeatures = () => import("../lib/motion-features.js").then((r) => r.default);
import { SITE, wa } from "../data/site.js";
import { Icon, Logo } from "./ui.jsx";

export const NAV = [
  ["/orthodontics/", "التقويم"],
  ["/results/", "النتائج"],
  ["/doctor/", "الدكتور"],
  ["/reviews/", "آراء المرضى"],
  ["/videos/", "فيديوهات"],
  ["/blog/", "مقالات ونصائح"],
  ["/gulf-patients/", "لمرضى الخليج"],
];

/* ---------- modal (video / lightbox) ---------- */
const ModalCtx = createContext(() => {});
export const useModal = () => useContext(ModalCtx);

function videoEmbed(url, title) {
  if (!url) return (
    <div style={{ padding: "2rem" }}>
      <p style={{ marginBottom: "1rem" }}>سيُضاف هذا الفيديو قريبًا.</p>
      {SITE.facebook && <a className="btn btn--champ btn--sm" href={SITE.facebook} target="_blank" rel="noopener">شاهد فيديوهات الدكتور على فيسبوك</a>}
    </div>
  );
  if (/facebook\.com|fb\.watch/.test(url)) return <iframe title={title} src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
  const yt = url.match(/(?:v=|be\/|shorts\/)([\w-]{11})/);
  if (yt) return <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
  return <video src={url} controls autoPlay playsInline />;
}
export const openVideo = (open, v) => {
  if (!v.url && SITE.facebook) { window.open(SITE.facebook, "_blank", "noopener"); return; }
  open(<div className="modal-media">{videoEmbed(v.url, v.title)}</div>, v.title);
};

function Modal({ content, label, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    const k = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; prev?.focus?.(); };
  }, [onClose]);
  return (
    <m.div className="modal" role="dialog" aria-modal="true" aria-label={label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <m.div className="modal-box" initial={{ scale: 0.96, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="إغلاق">×</button>
        {content}
      </m.div>
    </m.div>
  );
}

/* ---------- header ---------- */
function Header({ menuOpen, setMenuOpen }) {
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const f = () => { const y = scrollY; setSolid(y > 20); setHide(y > 500 && y > last); last = y; };
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`hdr${solid || menuOpen ? " solid" : ""}${hide && !menuOpen ? " hide" : ""}`}>
      <nav className="nav container" aria-label="القائمة الرئيسية">
        <Link className="brand" to="/">
          <Logo />
          <span className="brand-txt"><b>{SITE.shortAr}</b><span>ORTHODONTIST</span></span>
        </Link>
        <ul className="nav-links">
          {NAV.map(([to, t]) => <li key={to}><NavLink to={to} className={({ isActive }) => (isActive ? "active" : "")}>{t}</NavLink></li>)}
        </ul>
        <div className="nav-end">
          <Link className="btn btn--primary btn--sm" to="/book/">احجز استشارتك</Link>
          <button className="menu-btn" aria-expanded={menuOpen} aria-controls="mmenu" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setMenuOpen(!menuOpen)}><i /></button>
        </div>
      </nav>
    </header>
  );
}

function MobileMenu({ close }) {
  const items = [["/", "الرئيسية"], ...NAV, ["/smile-check/", "اختبار الابتسامة"], ["/book/", "احجز استشارتك"]];
  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const k = (e) => e.key === "Escape" && close();
    addEventListener("keydown", k);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", k); };
  }, [close]);
  return (
    <m.div id="mmenu" className="mmenu" initial={{ clipPath: "circle(0% at 6% 4%)" }} animate={{ clipPath: "circle(150% at 6% 4%)" }} exit={{ clipPath: "circle(0% at 6% 4%)" }} transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}>
      <ol>
        {items.map(([to, t], i) => (
          <m.li key={to} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.04 }}>
            <Link className="mlink" to={to} onClick={close}><small>{String(i + 1).padStart(2, "0")}</small>{t}</Link>
          </m.li>
        ))}
      </ol>
      <div className="actions mt6">
        <a className="btn btn--wa" href={wa()} target="_blank" rel="noopener"><Icon.wa /> واتساب</a>
        {SITE.phone && <a className="btn btn--ghost" href={`tel:${SITE.phone}`}><Icon.phone /> اتصال</a>}
      </div>
    </m.div>
  );
}

function Footer() {
  const socials = [[SITE.facebook, Icon.fb, "فيسبوك"], [SITE.instagram, Icon.ig, "إنستغرام"], [SITE.tiktok, Icon.tt, "تيك توك"]].filter((s) => s[0]);
  return (
    <footer className="ftr">
      <div className="container">
        <div className="ftr-grid">
          <div>
            <Logo />
            <p>{SITE.nameAr} — {SITE.titleAr}. عيادة هادئة في المهندسين لتقويم أسنان البالغين بخطة واضحة ومواعيد منظمة.</p>
            {socials.length > 0 && <div className="socials">{socials.map(([u, I, n]) => <a key={n} href={u} target="_blank" rel="noopener" aria-label={n}><I /></a>)}</div>}
          </div>
          <div><h2>الموقع</h2><ul>{NAV.slice(0, 4).map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}</ul></div>
          <div><h2>اكتشف</h2><ul>{[...NAV.slice(4), ["/smile-check/", "اختبار الابتسامة"]].map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}</ul></div>
          <div><h2>العيادة</h2><ul>
            <li>{SITE.addressAr}</li>
            {SITE.streetAr && <li>{SITE.streetAr}</li>}
            {SITE.hoursAr && <li>{SITE.hoursAr}</li>}
            {SITE.phone && <li><a href={`tel:${SITE.phone}`} dir="ltr">{SITE.phoneDisplay}</a></li>}
            <li><Link to="/book/" style={{ color: "var(--champ)" }}>احجز استشارتك ←</Link></li>
          </ul></div>
        </div>
        <div className="ftr-bottom"><span>© {new Date().getFullYear()} {SITE.nameAr}. جميع الحقوق محفوظة.</span><span>المعلومات للتثقيف ولا تغني عن الكشف الطبي.</span></div>
      </div>
    </footer>
  );
}

function MobileBar() {
  const [off, setOff] = useState(true);
  useEffect(() => { const f = () => setOff(scrollY < innerHeight * 0.5); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <div className={`mbar${off ? " off" : ""}`} style={SITE.phone ? undefined : { gridTemplateColumns: "1fr" }}>
      {SITE.phone && <a className="btn btn--ghost" href={`tel:${SITE.phone}`}><Icon.phone /> اتصال</a>}
      <a className="btn btn--wa" href={wa()} target="_blank" rel="noopener"><Icon.wa /> احجز على واتساب</a>
    </div>
  );
}

/* ---------- custom cursor + magnetic buttons (fine pointers only) ---------- */
function Cursor() {
  const [on, setOn] = useState(false);
  const [state, setState] = useState({ hover: false, label: "" });
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 }), sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");
    let mag = null;
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target.closest?.("a, button, [data-cursor], input, select, textarea, label");
      const lbl = e.target.closest?.("[data-cursor]")?.dataset.cursor || "";
      setState((s) => (s.hover === !!t && s.label === lbl ? s : { hover: !!t, label: lbl }));
      const m = e.target.closest?.("[data-magnetic]");
      if (mag && mag !== m) { mag.style.transform = ""; mag = null; }
      if (m) { const r = m.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); m.style.transform = `translate(${dx * 0.22}px, ${dy * 0.3}px)`; mag = m; }
    };
    const leave = () => { x.set(-100); y.set(-100); };
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => { removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); document.documentElement.classList.remove("has-cursor"); };
  }, [x, y]);
  if (!on) return null;
  return (
    <>
      <m.div className={`cur-ring${state.label === "none" ? " gone" : state.hover ? " hover" : ""}${state.label && state.label !== "none" ? " label" : ""}`} style={{ x: sx, y: sy }} aria-hidden="true"><span>{state.label === "none" ? "" : state.label}</span></m.div>
      <m.div className="cur-dot" style={{ x, y }} aria-hidden="true" />
    </>
  );
}

const CURTAIN = [0.65, 0, 0.35, 1];
export default function Layout() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const open = useCallback((content, label = "") => setModal({ content, label }), []);
  const closeModal = useCallback(() => setModal(null), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const lenis = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, inst;
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1200));
    let cancelled = false;
    idle(() => !cancelled && import("lenis").then(({ default: Lenis }) => {
      inst = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -80 } });
      lenis.current = inst;
      const loop = (t) => { inst.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }));
    return () => { cancelled = true; cancelAnimationFrame(raf); inst?.destroy(); };
  }, []);
  const outlet = useOutlet();
  const first = useRef(true);
  useEffect(() => { first.current = false; }, []);
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  const toHashOrTop = useCallback(() => {
    const h = window.location.hash;
    const el = h && document.getElementById(h.slice(1));
    if (el) setTimeout(() => (lenis.current ? lenis.current.scrollTo(el, { offset: -90 }) : el.scrollIntoView()), 60);
    else lenis.current ? lenis.current.scrollTo(0, { immediate: true }) : scrollTo(0, 0);
  }, []);
  const prevPath = useRef(pathname);
  useEffect(() => { if (prevPath.current === pathname && hash) toHashOrTop(); prevPath.current = pathname; }, [pathname, hash, toHashOrTop]);
  useEffect(() => { modal || menuOpen ? lenis.current?.stop() : lenis.current?.start(); }, [modal, menuOpen]);

  return (
    <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user">
    <ModalCtx.Provider value={open}>
      <a className="skip" href="#main">تخطَّ إلى المحتوى</a>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <AnimatePresence>{menuOpen && <MobileMenu close={closeMenu} />}</AnimatePresence>
      <main id="main">
        <AnimatePresence mode="wait" initial={false} onExitComplete={toHashOrTop}>
          <m.div key={pathname} className="page">
            <m.div className={`curtain${first.current ? "" : " enter"}`} aria-hidden="true" initial={false} onAnimationEnd={(e) => e.currentTarget.classList.remove("enter")} exit={{ clipPath: ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"], transition: { duration: 0.5, ease: CURTAIN } }}>
              <Logo />
            </m.div>
            <m.div initial={first.current ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] } }} exit={{ opacity: 0, y: -20, transition: { duration: 0.35 } }}>
              {outlet}
            </m.div>
          </m.div>
        </AnimatePresence>
      </main>
      <Footer />
      <a className="fab" href={wa()} target="_blank" rel="noopener" aria-label="احجز على واتساب"><Icon.wa /></a>
      <MobileBar />
      <Cursor />
      <AnimatePresence>{modal && <Modal content={modal.content} label={modal.label} onClose={closeModal} />}</AnimatePresence>
    </ModalCtx.Provider>
    </MotionConfig>
    </LazyMotion>
  );
}
