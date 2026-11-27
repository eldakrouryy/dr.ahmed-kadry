import { useRef, useState, useEffect, useId } from "react";
import { Link } from "react-router";
import { m, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
import { SITE, wa } from "../data/site.js";
import { OPTIONS, WHY, CASES, REVIEWS, VIDEOS, VIDEO_REVIEWS } from "../data/content.js";
import { ARTICLES } from "../data/articles.js";
import { Icon, B, Logo, Pic, Reveal, SplitH, Stars } from "./ui.jsx";
import { CheckerPanel, Quiz, CaseCard, PostCards, VideoCovers, MapBlock } from "./sections.jsx";
import { useModal } from "./Layout.jsx";

const EASE = [0.22, 1, 0.36, 1];

/* ---------- Parallax image wrapper ---------- */
export function Parallax({ children, amount = 60, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  return (
    <div ref={ref} className={`plx ${className}`}>
      <m.div className="plx-in" style={{ y, scale: 1.14 }}>{children}</m.div>
    </div>
  );
}

/* ---------- Tabs with sliding indicator ---------- */
export function Tabs({ tabs, dark, children }) {
  const [i, setI] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const id = useId();
  const refs = useRef([]);
  const onKey = (e, k) => {
    const n = tabs.length;
    const go = (j) => { setI(j); refs.current[j]?.focus(); };
    if (e.key === "ArrowLeft") { e.preventDefault(); go((k + 1) % n); }
    if (e.key === "ArrowRight") { e.preventDefault(); go((k - 1 + n) % n); }
  };
  return (
    <div className={`tabs${dark ? " tabs--dark" : ""}`}>
      <div className="tabs-list" role="tablist">
        {tabs.map((t, k) => (
          <button key={t.label} ref={(el) => (refs.current[k] = el)} role="tab" id={`${id}-t${k}`} aria-controls={`${id}-p${k}`} aria-selected={i === k} tabIndex={i === k ? 0 : -1} className="tab" onClick={() => setI(k)} onKeyDown={(e) => onKey(e, k)} data-cursor="">
            {i === k && <m.span layoutId={`${id}-pill`} className="tab-pill" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
            <span className="tab-n">0{k + 1}</span>{t.label}
          </button>
        ))}
      </div>
      <div className="tabs-panels">
        <AnimatePresence mode="wait" initial={false}>
          <m.div key={i} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} initial={{ opacity: 0, y: 26, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -16, filter: "blur(6px)" }} transition={{ duration: 0.45, ease: EASE }}>
            {mounted ? children(i) : <div style={{ minHeight: 380 }} />}
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Doctor + why (merged) ---------- */
export function DoctorWhy() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section bg-mist dw">
      <div className="container dw-grid">
        <Reveal className="dw-visual">
          <span className="arch-outline" aria-hidden="true" />
          <Parallax className="arch-frame" amount={40}><Pic name="doctor-office" alt={`${SITE.nameAr} في عيادته`} sizes="(max-width:900px) 100vw, 40vw" /></Parallax>
          <div className="dw-badge"><Logo /><span>أخصائي تقويم<br />الأسنان</span></div>
        </Reveal>
        <div>
          <Reveal as="span" className="eyebrow">طبيبك</Reveal>
          <SplitH className="h2">{SITE.nameAr}</SplitH>
          <Reveal as="p" className="quote" d={2}>الابتسامة الجميلة ليست صدفة؛ هي خطة دقيقة تُنفَّذ بهدوء، خطوة بخطوة.</Reveal>
          <div className="why-acc" role="list">
            {WHY.map((w, k) => (
              <Reveal d={k} key={w.h} role="listitem">
                <button className={`wa-row${open === k ? " open" : ""}`} aria-expanded={open === k} onClick={() => setOpen(k)} onMouseEnter={() => setOpen(k)}>
                  <span className="wa-n">0{k + 1}</span>
                  <span className="wa-h">{w.h}</span>
                  <span className="wa-plus" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {open === k && (
                    <m.div className="wa-body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                      <p>{w.p} <Link className="link" to={w.to}>{w.proof}</Link></p>
                    </m.div>
                  )}
                </AnimatePresence>
              </Reveal>
            ))}
          </div>
          <Reveal className="actions mt6" d={5}><Link className="btn btn--primary" to="/doctor/" data-magnetic>تعرّف على الدكتور</Link></Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Explore hub ---------- */
function OptionsCompact() {
  const [sel, setSel] = useState(0);
  const o = OPTIONS[sel];
  const bars = [["غير ملحوظ", "discreet"], ["دقة التحكم", "control"], ["سهولة العناية", "care"]];
  return (
    <div className="ocmp">
      <div className="ocmp-list" role="group" aria-label="أنواع التقويم">
        {OPTIONS.map((x, k) => (
          <button key={x.id} className="ocmp-item" aria-pressed={sel === k} onClick={() => setSel(k)} onMouseEnter={() => setSel(k)}>
            <span className="latin">{x.en}</span><b>{x.ar}</b>
          </button>
        ))}
      </div>
      <div className="ocmp-detail" aria-live="polite">
        <AnimatePresence mode="wait">
          <m.div key={o.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.35, ease: EASE }}>
            <h3>{o.ar}</h3>
            <p>{o.text}</p>
            <div className="ocmp-bars">
              {bars.map(([l, k]) => (
                <div key={k} className="ocmp-bar"><span>{l}</span><i><m.b initial={{ width: 0 }} animate={{ width: `${o.m[k] * 20}%` }} transition={{ duration: 0.8, ease: EASE, delay: 0.1 }} /></i></div>
              ))}
            </div>
            <p className="ocmp-best"><B /> يناسب: {o.best}</p>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
export function ExploreHub() {
  return (
    <section className="section dark hub" id="explore">
      <div className="container">
        <div className="sec-head sec-head--split">
          <div><Reveal as="span" className="eyebrow">ابدأ من هنا</Reveal><SplitH className="h2">اعرف ما تحتاجه ابتسامتك <em>في دقيقة</em>.</SplitH></div>
          <Reveal as="p" className="lead" d={2}>اكتشف حالتك، أو اختبر نفسك في 60 ثانية، أو قارن أنواع التقويم — ثم أرسل النتيجة للدكتور.</Reveal>
        </div>
        <Reveal>
          <Tabs dark tabs={[{ label: "ماذا تلاحظ؟" }, { label: "اختبار 60 ثانية" }, { label: "قارن الخيارات" }]}>
            {(i) => i === 0 ? <CheckerPanel /> : i === 1 ? <div className="hub-quiz"><Quiz /></div> : <OptionsCompact />}
          </Tabs>
        </Reveal>
        <Reveal className="hub-more" d={2}><Link className="link" to="/orthodontics/">كل ما تحتاج معرفته عن التقويم</Link></Reveal>
      </div>
    </section>
  );
}

/* ---------- Proof: horizontal scroll gallery ---------- */
export function ProofGallery() {
  const wrap = useRef(null), track = useRef(null);
  const [shift, setShift] = useState(0);
  useEffect(() => {
    const m = () => { const t = track.current; if (!t) return; const v = t.parentElement, cs = getComputedStyle(v); const inner = v.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); setShift(Math.max(0, t.offsetWidth - inner)); };
    m(); addEventListener("resize", m);
    const t = setTimeout(m, 400);
    return () => { removeEventListener("resize", m); clearTimeout(t); };
  }, []);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useSpring(useTransform(scrollYProgress, [0.04, 0.9], [0, shift + 24]), { stiffness: 120, damping: 30, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);
  return (
    <section className="proof" ref={wrap} style={{ "--shift": `${shift}px` }}>
      <div className="proof-pin">
        <div className="container proof-head">
          <div><Reveal as="span" className="eyebrow">الدليل</Reveal><SplitH className="h2">قبل وبعد: <em>نتائج حقيقية من العيادة</em>.</SplitH></div>
          <div className="proof-meta">
            <div className="proof-bar" aria-hidden="true"><m.i style={{ scaleX: bar }} /></div>
            <Link className="link" to="/results/">كل النتائج</Link>
          </div>
        </div>
        <div className="proof-view" data-cursor="اسحب">
          <m.div className="proof-track" ref={track} style={{ x }}>
            {CASES.map((c, k) => <div className="proof-item" key={c.id}><span className="proof-n">0{k + 1} / 0{CASES.length}</span><CaseCard c={c} i={0} label={`حالة ${String(k + 1).padStart(2, "0")}`} /></div>)}
            <div className="proof-item proof-end">
              <p className="proof-quote">كل صورة هنا لمريض حقيقي من العيادة — بلا فلاتر وبلا صور من الإنترنت.</p>
              <div className="actions"><Link className="btn btn--primary" to="/results/" data-magnetic>شاهد كل النتائج</Link><Link className="btn btn--ghost" to="/reviews/">آراء المرضى</Link></div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Stories hub ---------- */
export function StoriesHub() {
  return (
    <section className="section">
      <div className="container">
        <div className="sec-head sec-head--split">
          <div><Reveal as="span" className="eyebrow">من العيادة</Reveal><SplitH className="h2">تجارب المرضى <em>ونصائح الدكتور</em>.</SplitH></div>
          <Reveal as="p" className="lead" d={2}>اسمع من المرضى، شاهد الدكتور يشرح، أو اقرأ قبل أن تقرر.</Reveal>
        </div>
        <Reveal>
          <Tabs tabs={[{ label: "تجارب المرضى" }, { label: "فيديوهات الدكتور" }, { label: "مقالات" }]}>
            {(i) => (
              <>
                {i === 0 && <VideoCovers list={VIDEO_REVIEWS.slice(0, 3)} light reviews />}
                {i === 1 && <VideoCovers list={VIDEOS.slice(0, 3)} />}
                {i === 2 && <PostCards list={ARTICLES.slice(0, 3)} />}
                <div className="hub-more"><Link className="link" to={["/reviews/", "/videos/", "/blog/"][i]}>{["كل التجارب", "كل الفيديوهات", "كل المقالات"][i]}</Link></div>
              </>
            )}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Visit (clinic + map + final CTA) ---------- */
export function Visit() {
  return (
    <section className="section dark-2 visit">
      <div className="container visit-grid">
        <div>
          <Reveal as="span" className="eyebrow">زيارتك الأولى</Reveal>
          <SplitH className="h2">مكان هادئ في المهندسين، <em>ووقتك محترم</em>.</SplitH>
          <Reveal as="p" className="lead mt5" d={2}>كشف كامل، صور، وشرح واضح لحالتك وخياراتك — وتخرج بخطة مكتوبة. القرار بعدها لك.</Reveal>
          <Reveal className="visit-steps" d={3}>
            {["أرسل رسالة على واتساب", "نؤكد موعدك المناسب", "كشف هادئ وخطة مكتوبة"].map((t, k) => <div key={t}><span>0{k + 1}</span>{t}</div>)}
          </Reveal>
          <Reveal className="actions mt7" d={4}>
            <a className="btn btn--champ" href={wa()} target="_blank" rel="noopener" data-magnetic><Icon.wa /> احجز على واتساب</a>
            <Link className="btn btn--ghost" to="/book/">احجز بخطوات</Link>
          </Reveal>
          <Reveal as="p" className="visit-addr" d={5}>{SITE.addressAr}{SITE.hoursAr && <> · {SITE.hoursAr}</>}</Reveal>
        </div>
        <Reveal d={1}><MapBlock /></Reveal>
      </div>
    </section>
  );
}
