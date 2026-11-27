import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useScroll, useMotionValueEvent } from "motion/react";
import { SITE, wa } from "../data/site.js";
import { Icon } from "./ui.jsx";

const STAGES = [
  { k: "", h: "", p: "" },
  { k: "المرحلة 1 · تركيب التقويم", h: "حاصرات دقيقة على كل سن", p: "تُثبَّت الحاصرات على الأسنان، ويُربط بها سلك التقويم الذي يقود حركتها." },
  { k: "المرحلة 2 · ترتيب الأسنان", h: "إغلاق الفراغات وتسوية أطوال الأسنان", p: "يسحب السلك الأسنان تدريجيًا بقوى خفيفة: تُغلق الفراغات، وتتساوى الأطوال، ويستقيم كل سن في مكانه." },
  { k: "المرحلة 3 · النتيجة", h: "ابتسامة هوليوود بأسنانك الطبيعية", p: "بعد فك التقويم: أسنان مصطفّة ومتساوية تُظهر جمال ابتسامتك، والمثبّت يحافظ على النتيجة." },
];

export default function Hero3D() {
  const sec = useRef(null), stage = useRef(null), api = useRef(null);
  const [step, setStep] = useState(0);
  const [pct, setPct] = useState(0);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    api.current?.setProgress(v);
    const s = v < 0.1 ? 0 : v < 0.3 ? 1 : v < 0.82 ? 2 : 3;
    setStep((c) => (c === s ? c : s));
    setPct(Math.round(Math.min(1, Math.max(0, (v - 0.3) / 0.5)) * 100));
  });

  // The 3D engine (three.js) loads only after the visitor interacts — the first paint is a light, identical still image.
  useEffect(() => {
    let disposed = false, started = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = () => {
      if (started || disposed) return; started = true;
      events.forEach((e) => removeEventListener(e, start));
      import("../lib/jaw3d.js").then(({ createJaw }) => {
        if (disposed || !stage.current) return;
        try {
          api.current = createJaw(stage.current, { onReady: () => setReady(true) });
          api.current.setProgress(reduce ? 1 : scrollYProgress.get());
        } catch { setFailed(true); }
      }).catch(() => setFailed(true));
    };
    const events = ["scroll", "pointermove", "pointerdown", "touchstart", "keydown", "wheel"];
    events.forEach((e) => addEventListener(e, start, { passive: true, once: true }));
    if (scrollY > 40) start();
    return () => { disposed = true; events.forEach((e) => removeEventListener(e, start)); api.current?.dispose(); api.current = null; };
  }, []); // eslint-disable-line

  return (
    <section className="h3d" ref={sec} aria-label="تقويم الأسنان: من الفراغات وعدم الانتظام إلى ابتسامة متناسقة">
      <div className="h3d-pin">
        <div className={`h3d-stage${ready ? " ready" : ""}`} ref={stage} aria-hidden="true">
          <img className="h3d-poster" src="/assets/img/hero-jaw.webp" srcSet="/assets/img/hero-jaw-640.webp 640w, /assets/img/hero-jaw-900.webp 900w, /assets/img/hero-jaw.webp 1200w" sizes="(max-width:1100px) 100vw, 58vw" alt="" width="1200" height="900" fetchPriority="high" decoding="async" />
        </div>
        <div className="container h3d-ui">
          <div className={`h3d-intro${step === 0 ? " on" : ""}`}>
            <span className="eyebrow hin" style={{ "--d": 0 }}>أخصائي تقويم الأسنان · المهندسين، القاهرة</span>
            <h1 className="hin" style={{ "--d": 1 }}>ابتسامة هوليوود<br /><em>تبدأ بأسنان مستقيمة.</em></h1>
            <p className="lead hin" style={{ "--d": 2 }}>تقويم أسنان للبالغين مع {SITE.shortAr} يغلق الفراغات ويضبط مستوى الأسنان — بخطة مكتوبة من أول زيارة، في عيادة هادئة بالمهندسين.</p>
            <div className="actions hin" style={{ "--d": 3 }}>
              <a className="btn btn--primary" href={wa()} target="_blank" rel="noopener" data-magnetic><Icon.wa /> احجز استشارتك</a>
              <Link className="btn btn--ghost" to="/results/">شاهد النتائج</Link>
            </div>
          </div>
          {STAGES.slice(1).map((s, i) => (
            <div key={s.k} className={`h3d-cap${step === i + 1 ? " on" : ""}`} aria-hidden={step !== i + 1}>
              <span className="story-num">{s.k}</span>
              <h2>{s.h}</h2>
              <p>{s.p}</p>
              {i === 1 && <div className="h3d-meter"><i style={{ transform: `scaleX(${pct / 100})` }} /><b>{pct}%</b></div>}
              {i === 2 && <div className="actions mt5"><a className="btn btn--primary" href={wa("مرحبًا د. أحمد، أرغب في معرفة خطة ابتسامتي.")} target="_blank" rel="noopener" tabIndex={step === 3 ? 0 : -1} data-magnetic><Icon.wa /> اعرف خطة ابتسامتك</a></div>}
            </div>
          ))}
        </div>
        <div className={`h3d-scroll${step === 0 ? "" : " off"}`} aria-hidden="true"><span>مرّر لأسفل وشاهد التقويم يرتّب الأسنان</span><i /></div>
      </div>
    </section>
  );
}
