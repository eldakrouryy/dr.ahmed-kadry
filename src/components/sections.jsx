import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { m, useReducedMotion, AnimatePresence } from "motion/react";
import { SITE, wa } from "../data/site.js";
import { CONDITIONS, SYMPTOMS, OPTIONS, WHY, JOURNEY, CASES, REVIEWS, VIDEOS } from "../data/content.js";
import { ARTICLES } from "../data/articles.js";
import { Icon, B, Logo, Pic, Reveal, SplitH, SecHead, Stars } from "./ui.jsx";
import { useModal, openVideo } from "./Layout.jsx";

/* ================= HERO ================= */
export function Hero() {
  const reduce = useReducedMotion();
  const [showDuring, setShowDuring] = useState(false);
  useEffect(() => { if (reduce) return; const t = setInterval(() => setShowDuring((s) => !s), 2600); return () => clearInterval(t); }, [reduce]);
  const fade = (d) => ({ style: { "--d": d } });
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <svg className="hero-arch" viewBox="0 0 800 600" fill="none" aria-hidden="true">
        <m.path d="M40 600 C40 220 200 40 400 40 C600 40 760 220 760 600" stroke="currentColor" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1], delay: 0.3 }} />
        <m.path d="M120 600 C120 290 240 130 400 130 C560 130 680 290 680 600" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1], delay: 0.6 }} />
      </svg>
      <div className="container hero-grid">
        <div>
          <span className="eyebrow hin" {...fade(0)}>أخصائي تقويم الأسنان · المهندسين، القاهرة</span>
          <h1 className="hin" {...fade(1)}>
            ابتسامة تليق بك،{" "}
            <em>بتوقيع أخصائي
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><m.path d="M4 14 Q150 -2 296 14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 1.1, ease: [0.65, 0, 0.35, 1] }} /></svg>
            </em>{" "}
            تقويم.
          </h1>
          <p className="lead hin" {...fade(2)}>تقويم أسنان للبالغين بخطة مكتوبة من أول زيارة، في عيادة هادئة بالمهندسين — وبمواعيد تناسب القادمين من الخليج.</p>
          <div className="actions hin" {...fade(3)}>
            <a className="btn btn--primary" href={wa()} target="_blank" rel="noopener" data-magnetic><Icon.wa /> احجز استشارتك على واتساب</a>
            <a className="btn btn--ghost" href="#story">شاهد قصة الابتسامة</a>
          </div>
          <div className="hero-facts hin" {...fade(4)}>
            <div><b>تقويم فقط</b><span>تخصص دقيق</span></div>
            <div><b>خطة مكتوبة</b><span>المدة والتكلفة قبل البدء</span></div>
            <div><b>انتظار أقل</b><span>مواعيد منظمة</span></div>
          </div>
        </div>
        <div className="hero-visual hin" style={{ "--d": 1 }}>
          <span className="arch-outline" aria-hidden="true" />
          <div className="arch-frame"><Pic name="doctor-portrait" alt={`${SITE.nameAr} — أخصائي تقويم الأسنان`} eager sizes="(max-width:980px) 86vw, 470px" /></div>
          <div className="float-card cred-card hin" style={{ "--d": 7 }}>
            <Logo /><div><b>{SITE.shortAr}</b><span>أخصائي تقويم الأسنان</span></div>
          </div>
          <div className="float-card case-card hin" style={{ "--d": 9 }}>
            <Link to="/results/" aria-label="شاهد النتائج الحقيقية">
              <div className="ph">
                <Pic name="case-3-before" alt="" sizes="232px" />
                <Pic name="case-3-during" alt="" sizes="232px" style={{ opacity: showDuring ? 1 : 0 }} />
                <span className="tag">{showDuring ? "أثناء العلاج" : "قبل"}</span>
              </div>
              <p><b>حالة حقيقية</b><span className="muted">من العيادة ←</span></p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = ["تقويم البالغين", "تزاحم الأسنان", "الفراغات", "بروز الأسنان", "العضّة العميقة", "العضّة العكسية", "التقويم الخزفي", "التقويم الشفاف", "المثبّت بعد التقويم"];
  return (
    <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0, 1].map((k) => <span key={k}>{items.map((t) => <span key={t}>{t}<B /></span>)}</span>)}</div></div>
  );
}

/* ================= DOCTOR ================= */
export function DoctorIntro({ full = false }) {
  const d = SITE.doctor;
  const creds = [
    ["أخصائي تقويم الأسنان", "تخصص وممارسة يومية في تقويم البالغين"],
    ["MOrth — Part A", d.morth],
    d.yearsExperience && [d.yearsExperience, "سنوات خبرة في التقويم"],
    d.casesTreated && [d.casesTreated, "حالة تقويم"],
    d.university && ["التعليم", d.university],
    d.postgrad && ["الدراسات العليا", d.postgrad],
    ...d.memberships.map((m) => ["عضوية", m]),
  ].filter(Boolean);
  return (
    <section className="section bg-mist">
      <div className="container doc-grid">
        <Reveal className="doc-visual">
          <span className="arch-outline" aria-hidden="true" />
          <div className="arch-frame"><Pic name="doctor-office" alt={`${SITE.nameAr} في عيادته`} sizes="(max-width:900px) 100vw, 40vw" /></div>
        </Reveal>
        <div>
          <Reveal as="span" className="eyebrow">طبيبك</Reveal>
          <SplitH className="h2">{SITE.nameAr}</SplitH>
          <Reveal as="p" className="quote" d={2}>الابتسامة الجميلة ليست صدفة؛ هي خطة دقيقة تُنفَّذ بهدوء، خطوة بخطوة، حتى تصبح جزءًا منك.</Reveal>
          <Reveal className="creds" d={3}>{creds.slice(0, full ? 99 : 4).map(([b, s]) => <div key={b + s}><b>{b}</b><span>{s}</span></div>)}</Reveal>
          <Reveal className="sign" d={4}><Logo /> DR. AHMED KADRY</Reveal>
          {!full && <Reveal className="actions mt6" d={5}><Link className="link" to="/doctor/">تعرّف على الدكتور</Link></Reveal>}
        </div>
      </div>
    </section>
  );
}

/* ================= WHY ================= */
export function WhyUs({ planOnly = false }) {
  return (
    <section className="section">
      <div className="container">
        {!planOnly && <SecHead split eyebrow="لماذا نحن" title={<>لأن ابتسامتك <em>قرار كبير</em>، تستحق طبيبًا يفكّر فيها مثلك.</>} lead="كل وعد هنا مربوط بدليل تراه بنفسك — لا جمل تسويقية عامة." />}
        {!planOnly && <div className="why">
          {WHY.map((w, i) => (
            <Reveal className="why-item" d={i} key={w.h}>
              <span className="why-n">0{i + 1}</span>
              <h3>{w.h}</h3>
              <p>{w.p}</p>
              <Link className="link" to={w.to}>{w.proof}</Link>
            </Reveal>
          ))}
        </div>}
        <div className="plan-doc">
          <Reveal>
            <span className="eyebrow">خطة العلاج المكتوبة</span>
            <h3 className="h2" style={{ fontSize: "var(--t-xl)" }}>تخرج من أول زيارة وفي يدك خطة واضحة.</h3>
            <p className="lead mt5">التشخيص، الخيارات المناسبة، المدة التقديرية، والتكلفة كاملة. تقرأها بهدوء وتقرر — بلا ضغط.</p>
          </Reveal>
          <Reveal d={2}>
            <div className="plan-paper" aria-hidden="true">
              <div className="plan-head"><b>خطة علاج تقويم</b><Logo /></div>
              {[["التشخيص", "تزاحم أمامي متوسط + ناب مرتفع"], ["الخيار المقترح", "تقويم ثابت خزفي"], ["المدة التقديرية", "14 – 18 شهرًا"], ["الزيارات", "كل 5 – 6 أسابيع"], ["التكلفة", <span className="blur" key="c">00,000 ج.م</span>]].map(([a, b]) => (
                <div className="plan-row" key={a}><span>{a}</span><span>{b}</span></div>
              ))}
              <span className="plan-stamp">مثال توضيحي</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================= SYMPTOM CHECKER ================= */
export function SymptomChecker() {
  return (
    <section className="section dark" id="conditions">
      <div className="container">
        <SecHead split eyebrow="متى تحتاج تقويمًا؟" title={<>ماذا تلاحظ <em>في ابتسامتك؟</em></>} lead="اختر كل ما ينطبق عليك، وسنوضح لك الحالة المرتبطة به وكيف يعالجها التقويم." />
        <CheckerPanel />
      </div>
    </section>
  );
}
export function CheckerPanel() {
  const [sel, setSel] = useState([]);
  const [focus, setFocus] = useState(null);
  const matches = [...new Set(sel.map((i) => SYMPTOMS[i].c))].map((id) => CONDITIONS.find((c) => c.id === id));
  const active = matches.find((m) => m.id === focus) || matches[0];
  const toggle = (i) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  return (
        <div className="checker">
          <Reveal className="chips" role="group" aria-label="ما تلاحظه في ابتسامتك">
            {SYMPTOMS.map((s, i) => <button key={s.t} className="chip" aria-pressed={sel.includes(i)} onClick={() => toggle(i)}><B />{s.t}</button>)}
          </Reveal>
          <div className="checker-out" aria-live="polite">
            <AnimatePresence mode="wait">
              {!active ? (
                <m.div key="empty" className="checker-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M10 74 C10 30 34 8 60 8 C86 8 110 30 110 74" /><path d="M26 74 C26 40 42 22 60 22 C78 22 94 40 94 74" strokeDasharray="3 4" /></svg>
                  <p>اختر ما تلاحظه من القائمة<br />لتظهر لك الحالة المطابقة.</p>
                </m.div>
              ) : (
                <m.div key={active.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
                  {matches.length > 1 && <div className="match-tabs">{matches.map((m) => <button key={m.id} aria-pressed={m.id === active.id} onClick={() => setFocus(m.id)}>{m.ar}</button>)}</div>}
                  <span className="latin" style={{ color: "var(--champ)" }}>{active.en}</span>
                  <h3>{active.ar}</h3>
                  <p>{active.text}</p>
                  <ul className="blist">{active.signs.map((s) => <li key={s}>{s}</li>)}</ul>
                  <div className="actions mt6">
                    <a className="btn btn--champ" href={wa(`مرحبًا د. أحمد، أعتقد أن لدي ${matches.map((m) => m.ar).join(" و")}، وأرغب في استشارة.`)} target="_blank" rel="noopener"><Icon.wa /> استشر الدكتور في حالتك</a>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
  );
}

/* ================= CASES ================= */
/** Before/after: hover (mouse) wipes to the full "after" from the pointer; on touch it reveals itself when scrolled into view.
    A visible قبل / بعد switch makes it obvious on every device. */
export function BeforeAfter({ c, label, sizes = "(max-width:760px) 100vw, 50vw", priority }) {
  const ref = useRef(null);
  const [after, setAfter] = useState(false);
  const touched = useRef(false);
  const origin = (x, y) => { const el = ref.current; if (!el) return; const b = el.getBoundingClientRect(); el.style.setProperty("--x", `${x - b.left}px`); el.style.setProperty("--y", `${y - b.top}px`); };
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !touched.current) { el.style.setProperty("--x", "50%"); el.style.setProperty("--y", "50%"); setTimeout(() => !touched.current && setAfter(true), 650); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const set = (v) => { touched.current = true; setAfter(v); };
  return (
    <div className="ba-wrap">
      <div
        ref={ref}
        className={`ba${after ? " full" : ""}`}
        data-cursor="none"
        onPointerEnter={(e) => { if (e.pointerType === "mouse") { origin(e.clientX, e.clientY); setAfter(true); } }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") { origin(e.clientX, e.clientY); setAfter(false); } }}
        onClick={(e) => { if (e.pointerType !== "mouse") { origin(e.clientX, e.clientY); set(!after); } }}
        role="img"
        aria-label={`${label}: صورة ${after ? "بعد" : "قبل"} العلاج`}
      >
        <Pic name={c.before} alt={`${label} — قبل العلاج`} sizes={sizes} eager={priority} />
        <div className="ba-after"><Pic name={c.after} alt={`${label} — بعد العلاج`} sizes={sizes} /></div>
      </div>
      <div className="ba-switch" role="group" aria-label="عرض قبل أو بعد">
        <button type="button" aria-pressed={!after} onClick={() => set(false)}>قبل</button>
        <button type="button" aria-pressed={after} onClick={() => set(true)}>بعد</button>
        <i style={{ transform: after ? "translateX(-100%)" : "none" }} aria-hidden="true" />
      </div>
    </div>
  );
}
export function CaseCard({ c, i = 0, label }) {
  const name = label || c.title;
  return (
    <Reveal d={i % 2} className="case">
      <BeforeAfter c={c} label={name} />
      <div className="case-meta"><h3>{name}</h3><span>{c.view}</span></div>
    </Reveal>
  );
}
export function CasesTeaser() {
  return (
    <section className="section bg-mist">
      <div className="container">
        <SecHead split eyebrow="نتائج حقيقية" title={<>حالات من عيادتنا، <em>بصورها الحقيقية</em>.</>} lead="صور لمرضانا قبل بدء العلاج وأثناء رحلة التقويم — اضغط على أي حالة لتكبيرها." />
        <div className="cases">{CASES.slice(0, 2).map((c, i) => <CaseCard c={c} i={i} key={c.id} />)}</div>
        <div className="actions mt7"><Link className="btn btn--primary" to="/results/">كل الحالات</Link><span className="note"><B /> النتائج تختلف حسب كل حالة.</span></div>
      </div>
    </section>
  );
}

/* ================= OPTIONS ================= */
const Meter = ({ label, v }) => <div className="meter"><span>{label}</span><i>{[1, 2, 3, 4, 5].map((n) => <b key={n} className={n <= v ? "on" : ""} />)}</i></div>;
export function Options() {
  return (
    <section className="section">
      <div className="container">
        <SecHead split eyebrow="خيارات التقويم" title={<>الخيار المناسب <em>لحالتك</em>، لا للموضة.</>} lead="مقارنة سريعة تساعدك تفهم الفرق — والقرار النهائي بعد التشخيص." />
        <div className="opts">
          {OPTIONS.map((o, i) => (
            <Reveal className="opt" d={i} key={o.id}>
              <span className="latin">{o.en}</span>
              <h3>{o.ar}</h3>
              <p>{o.text}</p>
              <div className="meters"><Meter label="غير ملحوظ" v={o.m.discreet} /><Meter label="دقة التحكم" v={o.m.control} /><Meter label="سهولة العناية" v={o.m.care} /></div>
              <div className="opt-best"><b>يناسب: </b>{o.best}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= JOURNEY ================= */
export function Journey() {
  return (
    <section className="section dark" id="journey">
      <div className="container">
        <SecHead split eyebrow="رحلتك معنا" title={<>من أول رسالة إلى <em>ابتسامتك الجديدة</em>.</>} lead="خمس خطوات واضحة. لا مفاجآت، ولا انتظار طويل، ولا قرارات تُتخذ عنك." />
        <div className="journey">
          {JOURNEY.map((s, i) => (
            <Reveal className="jstep" d={i} key={s.en}>
              <span className="jnode"><B /></span>
              <small>{String(i + 1).padStart(2, "0")} · {s.en}</small>
              <h3>{s.ar}</h3>
              <p>{s.p}</p>
              <em><B /> {s.note}</em>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= QUIZ ================= */
const QUIZ = [
  { key: "concern", q: "ما أكثر ما يزعجك في ابتسامتك؟", o: [["crowd", "أسنان متزاحمة أو ملتفة"], ["gap", "فراغات بين الأسنان"], ["protrude", "أسناني الأمامية بارزة للأمام"], ["bite", "العضّة غير منتظمة"], ["relapse", "رجعت بعد تقويم سابق"]] },
  { key: "age", q: "كم عمرك؟", o: [["u20", "أقل من 20"], ["20", "20 – 30"], ["30", "31 – 45"], ["45", "أكثر من 45"]] },
  { key: "priority", q: "ما الأهم بالنسبة لك؟", o: [["invisible", "ألا يظهر قدر الإمكان"], ["fast", "أسرع نتيجة ممكنة"], ["result", "أفضل نتيجة مهما كان الشكل"], ["cost", "تكلفة واضحة ومناسبة"]] },
  { key: "where", q: "أين تقيم حاليًا؟", o: [["cairo", "القاهرة / الجيزة"], ["egypt", "محافظة أخرى في مصر"], ["gulf", "إحدى دول الخليج"], ["other", "دولة أخرى"]] },
];
const QR = {
  crowd: "التزاحم يُعالج عادةً بتقويم ثابت أو شفاف بعد تقييم المساحة المتاحة في الفك.",
  gap: "الفراغات من أسرع الحالات استجابة للتقويم عادةً.",
  bite: "مشاكل العضّة تحتاج تشخيصًا دقيقًا بالأشعة قبل اختيار الخطة.",
  protrude: "بروز الأسنان يتحسن بشكل ملحوظ بالتقويم، وينعكس على شكل الشفاه والابتسامة.",
  relapse: "رجوع الأسنان شائع عند ترك المثبّت، ويُعالج غالبًا بخطة أقصر.",
};
const QP = { invisible: "الخيارات الأقل ظهورًا (الخزفي أو الشفاف) قد تناسبك — نتأكد من ملاءمتها لحالتك في الكشف.", fast: "سنضع خطة واقعية بمدة واضحة من أول زيارة.", cost: "ستحصل على التكلفة كاملة مكتوبة قبل البدء، بلا مفاجآت.", result: "التقويم الثابت يمنح أعلى دقة تحكم لمعظم الحالات." };
export function Quiz() {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState({});
  const done = i >= QUIZ.length;
  const pick = (k, v, label) => { setAns((a) => ({ ...a, [k]: { v, label } })); setTimeout(() => setI((x) => x + 1), 220); };
  const msg = `مرحبًا د. أحمد، أجريت اختبار الابتسامة على الموقع:\n${Object.values(ans).map((a) => "- " + a.label).join("\n")}\nأرغب في حجز استشارة.`;
  return (
    <div className="quiz">
      <div className="quiz-bar" aria-hidden="true"><b style={{ width: `${(Math.min(i, QUIZ.length) / QUIZ.length) * 100}%` }} /></div>
      <AnimatePresence mode="wait">
        <m.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.35 }}>
          {!done ? (
            <>
              <span className="quiz-count">السؤال {i + 1} من {QUIZ.length}</span>
              <p className="quiz-q" id={`qq${i}`}>{QUIZ[i].q}</p>
              <div className="quiz-opts" role="group" aria-labelledby={`qq${i}`}>
                {QUIZ[i].o.map(([v, t]) => <button key={v} className="qopt" aria-pressed={ans[QUIZ[i].key]?.v === v} onClick={() => pick(QUIZ[i].key, v, t)}><B />{t}</button>)}
              </div>
              {i > 0 && <button className="quiz-back" onClick={() => setI(i - 1)}>→ السابق</button>}
            </>
          ) : (
            <div className="quiz-result">
              <span className="quiz-count">النتيجة</span>
              <h3>حالتك غالبًا مناسبة جدًا للتقويم</h3>
              <ul className="blist">
                <li>{QR[ans.concern?.v]}</li>
                <li>{QP[ans.priority?.v]}</li>
                {ans.where?.v === "gulf" && <li>بما أنك في الخليج: نرتب موعد الكشف مسبقًا ليتوافق مع زيارتك للقاهرة.</li>}
                <li>الخطوة التالية: كشف وتشخيص تحصل بعده على خطة ومدة وتكلفة مكتوبة.</li>
              </ul>
              <div className="actions mt6">
                <a className="btn btn--wa" href={wa(msg)} target="_blank" rel="noopener"><Icon.wa /> أرسل نتيجتي واحجز</a>
                <button className="btn btn--ghost" onClick={() => { setAns({}); setI(0); }}>أعد الاختبار</button>
              </div>
              <p className="note mt5">نتيجة إرشادية — التشخيص النهائي بعد الكشف.</p>
            </div>
          )}
        </m.div>
      </AnimatePresence>
    </div>
  );
}
export function QuizSection() {
  return (
    <section className="section bg-mist" id="smile-check">
      <div className="container two top">
        <div>
          <Reveal as="span" className="eyebrow">اختبار الابتسامة · 60 ثانية</Reveal>
          <SplitH className="h2">هل تحتاج تقويمًا؟ <em>اعرف الآن.</em></SplitH>
          <Reveal as="p" className="lead mt5" d={2}>أربعة أسئلة سريعة تعطيك تصورًا مبدئيًا عن حالتك والخيار الأقرب لك — ثم أرسل نتيجتك مباشرة للدكتور.</Reveal>
        </div>
        <Reveal d={1}><Quiz /></Reveal>
      </div>
    </section>
  );
}

/* ================= REVIEWS & VIDEOS ================= */
export function ReviewCards({ list }) {
  return (
    <div className="reviews">
      {list.map((r, i) => (
        <Reveal as="figure" className="review" d={i % 3} key={i}>
          {r.sample && <span className="sample">نموذج</span>}
          <Stars n={r.stars} />
          <blockquote>{r.text}</blockquote>
          <figcaption><b>{r.name}</b><span>{r.from}</span></figcaption>
        </Reveal>
      ))}
    </div>
  );
}
export function VideoCovers({ list, rail, light, reviews }) {
  const open = useModal();
  return (
    <div className={rail ? "rail" : "vgrid"}>
      {list.map((v, i) => (
        <Reveal d={i % 4} key={v.n + v.title}>
          <button data-cursor="شاهد" className={`vcover${light ? " light" : ""}`} onClick={() => openVideo(open, v)} style={{ width: "100%" }}>
            {v.sample && <span className="sample">نموذج</span>}
            <span className="vplay"><Icon.play /></span>
            <span className="vn">{v.n}</span>
            <span><span className="vtag">{reviews ? "تجربة مريض" : v.tag}</span><span className="vt">{v.title}</span></span>
          </button>
        </Reveal>
      ))}
    </div>
  );
}
export function ReviewsSection({ videoReviews }) {
  return (
    <section className="section bg-mist">
      <div className="container">
        <SecHead split eyebrow="آراء المرضى" title={<>كلماتهم <em>أصدق</em> من كلماتنا.</>}><Link className="link" to="/reviews/">كل التقييمات</Link></SecHead>
        <ReviewCards list={REVIEWS.slice(0, 3)} />
        <h3 className="mt8" style={{ fontSize: "var(--t-lg)", marginBottom: "var(--s-5)" }}>تجاربهم بالفيديو</h3>
        <VideoCovers list={videoReviews} rail light reviews />
      </div>
    </section>
  );
}
export function VideosSection() {
  return (
    <section className="section dark">
      <div className="container">
        <SecHead split eyebrow="من صفحة الدكتور" title={<>نصائح قصيرة <em>بصوت الدكتور</em>.</>}><Link className="link" to="/videos/">كل الفيديوهات</Link></SecHead>
        <VideoCovers list={VIDEOS.slice(0, 3)} />
      </div>
    </section>
  );
}

/* ================= ARTICLES ================= */
export function PostCards({ list }) {
  return (
    <div className="posts">
      {list.map((a, i) => (
        <Reveal d={i % 3} key={a.slug}>
          <Link className="post" to={`/blog/${a.slug}/`}>
            <span className="post-cover" aria-hidden="true"><span className="pn">ARTICLE · {String(ARTICLES.indexOf(a) + 1).padStart(2, "0")}</span><span className="pt">{a.tag}</span></span>
            <span className="post-meta"><b>{a.tag}</b><span>{a.minutes} دقائق قراءة</span></span>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
export function ArticlesSection() {
  return (
    <section className="section">
      <div className="container">
        <SecHead split eyebrow="مقالات ونصائح" title={<>اقرأ قبل أن <em>تقرر</em>.</>}><Link className="link" to="/blog/">كل المقالات</Link></SecHead>
        <PostCards list={ARTICLES.slice(0, 3)} />
      </div>
    </section>
  );
}

/* ================= CLINIC + MAP ================= */
export function MapBlock() {
  return (
    <div className="map">
      {SITE.mapEmbed ? <iframe src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="موقع العيادة على الخريطة" /> : (
        <div className="map-fb"><div>
          <span className="pin" aria-hidden="true"><i /></span>
          <p style={{ fontFamily: "var(--f-display)", fontSize: "var(--t-md)" }}>العيادة في المهندسين</p>
          <p className="muted" style={{ fontSize: "var(--t-sm)" }}>{SITE.addressAr}</p>
          {SITE.mapUrl && <a className="btn btn--champ btn--sm mt5" href={SITE.mapUrl} target="_blank" rel="noopener">افتح في خرائط جوجل</a>}
        </div></div>
      )}
    </div>
  );
}
export function Clinic() {
  return (
    <section className="section dark">
      <div className="container two">
        <div>
          <Reveal as="span" className="eyebrow">العيادة · المهندسين</Reveal>
          <SplitH className="h2">مكان هادئ، <em>ووقتك محترم</em>.</SplitH>
          <Reveal as="p" className="lead mt5" d={2}>صُممت العيادة لتشعر بالراحة من لحظة دخولك: إضاءة هادئة، مساحة مريحة، ومواعيد منظمة حتى لا تقضي وقتك في الانتظار.</Reveal>
          <div className="calm">
            {[["هدوء", "تصميم مريح يخفف توتر الزيارة"], ["دقة المواعيد", "وقت انتظار قليل"], ["خصوصية", "استشارة شخصية بلا استعجال"]].map(([b, s], i) => <Reveal d={i} key={b}><b>{b}</b><span>{s}</span></Reveal>)}
          </div>
          <Reveal className="actions mt7" d={3}><Link className="btn btn--champ" to="/book/">احجز موعدك</Link><Link className="btn btn--ghost" to="/gulf-patients/">قادم من الخليج؟</Link></Reveal>
        </div>
        <Reveal d={1}><MapBlock /></Reveal>
      </div>
    </section>
  );
}

/* ================= CTA ================= */
export function Cta({ title = "ابتسامتك التي تستحقها تبدأ برسالة.", lead = "أرسل لنا على واتساب، وسنرتب لك موعد كشف هادئ تفهم فيه حالتك وخياراتك — والقرار لك." }) {
  return (
    <section className="section dark-2 cta">
      <div className="container">
        <Reveal><Logo /></Reveal>
        <SplitH className="h2">{title}</SplitH>
        <Reveal as="p" className="lead" d={2}>{lead}</Reveal>
        <Reveal className="actions" d={3}>
          <a className="btn btn--champ" href={wa()} target="_blank" rel="noopener" data-magnetic><Icon.wa /> احجز على واتساب</a>
          <Link className="btn btn--ghost" to="/smile-check/">اختبار الابتسامة</Link>
        </Reveal>
      </div>
    </section>
  );
}
