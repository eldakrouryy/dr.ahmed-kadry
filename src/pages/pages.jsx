import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { m, useScroll, AnimatePresence } from "motion/react";
import { SITE, wa } from "../data/site.js";
import { FAQ, CASES, REVIEWS, VIDEO_REVIEWS, VIDEOS, SEARCHES, CONDITIONS } from "../data/content.js";
import { ARTICLES } from "../data/articles.js";
import { Seo, faqLD, crumbLD } from "../lib/head.jsx";
import { Icon, B, Logo, Pic, Reveal, SplitH, SecHead, PageHero, Faq, Crumbs } from "../components/ui.jsx";
import Hero3D from "../components/Hero3D.jsx";
import { DoctorWhy, ExploreHub, ProofGallery, StoriesHub, Visit } from "../components/hubs.jsx";
import {
  Hero, Marquee, DoctorIntro, WhyUs, SymptomChecker, CaseCard, BeforeAfter, CasesTeaser, Options, Journey, Quiz, QuizSection,
  ReviewCards, VideoCovers, ReviewsSection, VideosSection, PostCards, ArticlesSection, MapBlock, Clinic, Cta,
} from "../components/sections.jsx";

const C = (...items) => [["/", "الرئيسية"], ...items];
const MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const fmtDate = (d) => { const [y, m, day] = d.split("-").map(Number); return `${day} ${MONTHS[m - 1]} ${y}`; };

/* ---------------- HOME ---------------- */
export function Home() {
  return (
    <>
      <Seo path="/" title={`${SITE.shortAr} | أخصائي تقويم الأسنان في المهندسين – القاهرة`} description="تقويم أسنان للبالغين مع د. أحمد قدري، أخصائي تقويم الأسنان في المهندسين بالقاهرة. خطة وتكلفة مكتوبة قبل البدء، عيادة هادئة ووقت انتظار قليل، ومواعيد تناسب القادمين من الخليج." ld={[{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.nameAr, url: SITE.domain + "/", inLanguage: "ar" }]} />
      <Hero3D />
      <ProofGallery />
      <DoctorWhy />
      <ExploreHub />
      <StoriesHub />
      <Visit />
    </>
  );
}

/* ---------------- ORTHODONTICS ---------------- */
export function Orthodontics() {
  return (
    <>
      <Seo path="/orthodontics/" title="تقويم الأسنان في القاهرة: الحالات، الأنواع، المدة والتكلفة | د. أحمد قدري" description="دليل تقويم الأسنان: متى تحتاجه، الحالات التي يعالجها، أنواع التقويم (معدني، خزفي، شفاف)، المدة، والأسئلة الشائعة — من أخصائي تقويم في المهندسين." ld={[faqLD(FAQ), crumbLD(C(["/orthodontics/", "تقويم الأسنان"]))]} />
      <PageHero crumbs={C(["/orthodontics/", "تقويم الأسنان"])} eyebrow="تقويم الأسنان" title={<>كل ما تحتاج معرفته <em>قبل أن تبدأ</em>.</>} lead="ما هو التقويم؟ متى تحتاجه؟ ما الخيارات؟ وكم يستغرق؟ دليل واضح ومختصر يجيب عن أسئلتك بصدق." />
      <section className="section bg-mist">
        <div className="container two">
          <div><Reveal as="span" className="eyebrow">ما هو التقويم؟</Reveal><SplitH className="h2">أكثر من <em>ابتسامة جميلة</em>.</SplitH></div>
          <Reveal d={1}>
            <p className="lead" style={{ maxWidth: "none" }}>تخصص يعيد ترتيب الأسنان والعضّة بقوى خفيفة ومدروسة على مدى زمني محسوب. النتيجة: ابتسامة متناسقة، مضغ أفضل، تنظيف أسهل، وحماية للأسنان من التآكل.</p>
            <ul className="blist mt6"><li>تحسين شكل الابتسامة وتناسق الوجه</li><li>تصحيح العضّة لراحة المضغ والنطق</li><li>تسهيل التنظيف وتقليل التسوس والتهاب اللثة</li><li>تقليل تآكل الأسنان والضغط على مفصل الفك</li><li>تحضير الفم للتركيبات والزراعات بشكل صحيح</li></ul>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SecHead split eyebrow="الحالات" title={<>في ماذا يُستخدم <em>التقويم</em>؟</>} lead="ثماني حالات شائعة يعالجها أخصائي التقويم — وأغلبها يظهر لدى البالغين أيضًا." />
          <div className="conds">
            {CONDITIONS.map((c, i) => (
              <Reveal as="article" className="cond" d={i % 4} key={c.id}>
                <span className="latin">{String(i + 1).padStart(2, "0")} · {c.en}</span>
                <h3>{c.ar}</h3>
                <p>{c.text}</p>
                <ul className="blist">{c.signs.map((s) => <li key={s}>{s}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Options />
      <Journey />
      <section className="section bg-mist" id="faq">
        <div className="container two top">
          <div><Reveal as="span" className="eyebrow">الأسئلة الشائعة</Reveal><SplitH className="h2">إجابات <em>واضحة</em> لأسئلتك.</SplitH><Reveal className="searches mt6" d={2}>{SEARCHES.map((s) => <span className="sq" key={s}><Icon.search />{s}</span>)}</Reveal></div>
          <Reveal d={1}><Faq items={FAQ} /></Reveal>
        </div>
      </section>
      <Cta title="مازال لديك سؤال؟ اسأل الدكتور مباشرة." lead="اكتب سؤالك على واتساب، ويرد عليك فريق العيادة بإجابة واضحة أو موعد مناسب." />
    </>
  );
}

/* ---------------- RESULTS ---------------- */
export function Results() {
  const [f, setF] = useState("all");
  const types = [["all", "كل الحالات"], ["crowding", "تزاحم"], ["protrusion", "بروز"]];
  const list = CASES.filter((c) => f === "all" || c.type === f);
  return (
    <>
      <Seo path="/results/" title="نتائج تقويم الأسنان قبل وبعد — حالات حقيقية | د. أحمد قدري" description="صور قبل وبعد لحالات تقويم أسنان حقيقية من عيادة د. أحمد قدري بالمهندسين: تزاحم، بروز، ومشاكل العضّة. مرّر على الصورة لترى النتيجة." ld={[crumbLD(C(["/results/", "النتائج"]))]} />
      <PageHero crumbs={C(["/results/", "النتائج"])} eyebrow="النتائج" title={<>حالات حقيقية، <em>تتحدث عن نفسها</em>.</>} lead="كل الصور لمرضى من العيادة. مرّر الماوس على الصورة — أو المسها على الموبايل — لترى النتيجة." />
      <section className="section bg-mist" style={{ paddingTop: "var(--s-8)" }}>
        <div className="container">
          <div className="filter" role="group" aria-label="تصفية الحالات">{types.map(([k, t]) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>{t}</button>)}</div>
          <div className="cases">{list.map((c, i) => <CaseCard c={c} i={i} key={c.id} />)}</div>
          <p className="note mt7"><B /> النتائج تختلف من شخص لآخر حسب الحالة والالتزام بالخطة.</p>
        </div>
      </section>
      <Cta title="حالتك قد تكون النتيجة القادمة." lead="أرسل صورة لابتسامتك على واتساب، ونخبرك بما يمكن أن يحققه التقويم لك." />
    </>
  );
}

/* ---------------- DOCTOR ---------------- */
export function Doctor() {
  return (
    <>
      <Seo path="/doctor/" type="profile" title={`${SITE.nameAr} — أخصائي تقويم الأسنان في المهندسين`} description="تعرّف على د. أحمد قدري المحجوب، أخصائي تقويم الأسنان في المهندسين بالقاهرة: فلسفته في العلاج، مؤهلاته، والعيادة الهادئة المصممة لراحتك." ld={[{ "@context": "https://schema.org", "@type": "Physician", name: SITE.nameEn, alternateName: SITE.nameAr, medicalSpecialty: "Orthodontics", image: SITE.domain + "/assets/img/doctor-portrait.jpg", url: SITE.domain + "/doctor/" }, crumbLD(C(["/doctor/", "الدكتور"]))]} />
      <section className="phero">
        <div className="container doc-grid">
          <div>
            <Crumbs items={C(["/doctor/", "الدكتور"])} />
            <Reveal as="span" className="eyebrow">أخصائي تقويم الأسنان</Reveal>
            <SplitH as="h1">{SITE.nameAr}</SplitH>
            <Reveal as="p" className="lead" d={3}>تقويم الأسنان هو تخصصي وعملي اليومي. أؤمن أن المريض يستحق أن يفهم حالته تمامًا، وأن يعرف خطته وتكلفتها قبل أن يبدأ، وأن يُحترم وقته.</Reveal>
            <Reveal className="actions mt6" d={4}><a className="btn btn--primary" href={wa()} target="_blank" rel="noopener"><Icon.wa /> تحدث مع الدكتور</a></Reveal>
          </div>
          <Reveal className="doc-visual" d={1}><span className="arch-outline" aria-hidden="true" /><div className="arch-frame"><Pic name="doctor-portrait" alt={SITE.nameAr} eager sizes="(max-width:900px) 100vw, 40vw" /></div></Reveal>
        </div>
      </section>
      <section className="section dark">
        <div className="container two top">
          <div><Reveal as="span" className="eyebrow">الفلسفة</Reveal><SplitH className="h2">دقة الطبيب، <em>وهدوء الصديق</em>.</SplitH></div>
          <Reveal d={1}>
            <p className="lead" style={{ maxWidth: "none" }}>كل ابتسامة لها قصة: ناب ظهر في غير مكانه، فراغ يُخفيه صاحبه في الصور، أو تقويم قديم لم تكتمل نتيجته. دوري أن أستمع أولًا، ثم أشرح بوضوح، ثم أضع خطة تحقق أفضل نتيجة بأقل إزعاج لحياتك.</p>
            <ul className="blist mt6"><li>تشخيص كامل بالصور والأشعة قبل أي قرار</li><li>شرح الخيارات بإيجابياتها وحدودها — بلا مبالغة</li><li>خطة مكتوبة بالمدة التقديرية والتكلفة</li><li>متابعة شخصية من نفس الطبيب حتى النهاية</li></ul>
          </Reveal>
        </div>
      </section>
      <DoctorIntro full />
      <WhyUs planOnly />
      <Cta title="سعيد بلقائك — والاستشارة تبدأ برسالة." lead="قابل الدكتور في استشارة هادئة، واسأل كل ما يشغلك قبل أي قرار." />
    </>
  );
}

/* ---------------- REVIEWS ---------------- */
export function Reviews() {
  return (
    <>
      <Seo path="/reviews/" title="آراء المرضى وتجاربهم مع تقويم الأسنان | د. أحمد قدري" description="تجارب مرضى تقويم الأسنان مع د. أحمد قدري في المهندسين — مكتوبة وبالفيديو، من القاهرة ودول الخليج." ld={[crumbLD(C(["/reviews/", "آراء المرضى"]))]} />
      <PageHero crumbs={C(["/reviews/", "آراء المرضى"])} eyebrow="آراء المرضى" title={<>ابتساماتهم <em>تحكي التجربة</em>.</>} lead="تجارب مرضانا من مصر ودول الخليج — بكلماتهم وأصواتهم." />
      <section className="section" style={{ paddingTop: 0 }}><div className="container"><h2 className="h2" style={{ fontSize: "var(--t-xl)", marginBottom: "var(--s-6)" }}>تجارب بالفيديو</h2><VideoCovers list={VIDEO_REVIEWS} light reviews /></div></section>
      <section className="section bg-mist"><div className="container"><h2 className="h2" style={{ fontSize: "var(--t-xl)", marginBottom: "var(--s-6)" }}>تقييمات مكتوبة</h2><ReviewCards list={REVIEWS} /></div></section>
      <Cta title="ابتسامتك قد تكون القصة التالية." lead="ابدأ بكشف وخطة مكتوبة، ثم شاركنا تجربتك بعد ابتسامتك الجديدة." />
    </>
  );
}

/* ---------------- VIDEOS ---------------- */
export function Videos() {
  return (
    <>
      <Seo path="/videos/" title="فيديوهات عن تقويم الأسنان — نصائح وشرح | د. أحمد قدري" description="فيديوهات قصيرة من د. أحمد قدري أخصائي التقويم: نصائح، شرح أنواع التقويم، العناية بالأسنان أثناء التقويم، وإجابات لأسئلة المرضى." ld={[crumbLD(C(["/videos/", "فيديوهات"]))]} />
      <PageHero crumbs={C(["/videos/", "فيديوهات"])} eyebrow="فيديوهات" title={<>التقويم، <em>ببساطة</em>.</>} lead="شرح ونصائح قصيرة بصوت الدكتور — من صفحته على فيسبوك." />
      <section className="section" style={{ paddingTop: 0 }}><div className="container"><VideoCovers list={VIDEOS} />{SITE.facebook && <div className="actions mt7"><a className="btn btn--ghost" href={SITE.facebook} target="_blank" rel="noopener"><Icon.fb /> تابع الدكتور على فيسبوك</a></div>}</div></section>
      <Cta title="شاهدت ما يكفي؟ لنتحدث عن ابتسامتك." lead="الفيديوهات تشرح الصورة العامة؛ الكشف يشرح حالتك أنت." />
    </>
  );
}

/* ---------------- BLOG ---------------- */
export function Blog() {
  return (
    <>
      <Seo path="/blog/" title="مقالات ونصائح تقويم الأسنان | د. أحمد قدري" description="مقالات ونصائح من أخصائي تقويم الأسنان د. أحمد قدري: تقويم الكبار، مدة التقويم، الفرق بين الأنواع، والعناية بالأسنان أثناء العلاج." ld={[crumbLD(C(["/blog/", "مقالات ونصائح"]))]} />
      <PageHero crumbs={C(["/blog/", "مقالات ونصائح"])} eyebrow="مقالات ونصائح" title={<>اقرأ، افهم، <em>ثم قرّر</em>.</>} lead="يكتبها الدكتور ليجيب عن أكثر الأسئلة التي يسمعها في العيادة." />
      <section className="section" style={{ paddingTop: 0 }}><div className="container"><PostCards list={ARTICLES} /></div></section>
      <Cta title="قرأت عن التقويم؟ الخطوة التالية بسيطة." lead="احجز كشفًا لتعرف أي الخيارات يناسبك أنت فعلًا." />
    </>
  );
}

export function Article() {
  const { slug } = useParams();
  const a = ARTICLES.find((x) => x.slug === slug);
  const { scrollYProgress } = useScroll();
  if (!a) return <NotFound />;
  const path = `/blog/${a.slug}/`;
  return (
    <>
      <Seo path={path} type="article" title={`${a.title} | د. أحمد قدري`} description={a.description} ld={[{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, datePublished: a.date, inLanguage: "ar", author: { "@type": "Person", name: SITE.nameEn, url: SITE.domain + "/doctor/" }, image: SITE.domain + "/assets/img/og.jpg", mainEntityOfPage: SITE.domain + path }, crumbLD(C(["/blog/", "مقالات ونصائح"], [path, a.title]))]} />
      <m.div className="read-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <section className="article-hero">
        <div className="container">
          <Crumbs items={C(["/blog/", "مقالات ونصائح"], [path, a.tag])} />
          <Reveal as="span" className="eyebrow">{a.tag}</Reveal>
          <SplitH as="h1">{a.title}</SplitH>
          <Reveal className="article-meta" d={2}><img src="/assets/img/doctor-portrait.jpg" alt="" width="42" height="42" /><span>بقلم {SITE.shortAr}</span><time dateTime={a.date}>{fmtDate(a.date)}</time><span>{a.minutes} دقائق قراءة</span></Reveal>
        </div>
      </section>
      <section className="section bg-mist" style={{ paddingTop: "var(--s-8)" }}>
        <div className="container article-layout">
          <article className="prose" dangerouslySetInnerHTML={{ __html: a.body }} />
          <aside className="aside">
            <div className="aside-card"><img src="/assets/img/doctor-portrait.jpg" alt={SITE.nameAr} width="64" height="64" loading="lazy" /><h3>{SITE.nameAr}</h3><a className="btn btn--wa btn--sm" href={wa(`مرحبًا د. أحمد، قرأت مقال "${a.title}" ولدي سؤال.`)} target="_blank" rel="noopener"><Icon.wa /> اسأل الدكتور</a></div>
          </aside>
        </div>
      </section>
      <section className="section"><div className="container"><span className="eyebrow">اقرأ أيضًا</span><ul className="related">{ARTICLES.filter((x) => x.slug !== a.slug).map((x) => <li key={x.slug}><Link to={`/blog/${x.slug}/`}><span>{x.tag}</span>{x.title}</Link></li>)}</ul></div></section>
      <Cta title={`سؤال عن ${a.tag}؟`} lead={`اسأل ${SITE.shortAr} مباشرة على واتساب بعد قراءة «${a.title}».`} />
    </>
  );
}

/* ---------------- GULF ---------------- */
const GULF_FAQ = [
  { q: "هل يمكن بدء التقويم خلال زيارة قصيرة للقاهرة؟", a: "نحدد الكشف في أول أيام زيارتك، ونناقش معك إمكانية البدء في نفس الرحلة حسب حالتك وجدول سفرك." },
  { q: "ماذا لو انكسرت حاصرة وأنا خارج مصر؟", a: "أرسل صورة على واتساب ونوجهك فورًا؛ ونرتب الإصلاح في زيارتك التالية بما لا يعطل خطتك." },
  { q: "هل أحتاج تقارير أو أشعة من بلدي؟", a: "ليس شرطًا. أي أشعة حديثة تساعدنا في التحضير، والفحص الكامل يتم في العيادة." },
  { q: "هل يناسب التقويم الشفاف من يسافر كثيرًا؟", a: "قد يكون مناسبًا لكثير من المسافرين، لكن ملاءمته لحالتك يحددها الطبيب بعد التشخيص." },
];
export function Gulf() {
  return (
    <>
      <Seo path="/gulf-patients/" title="تقويم الأسنان في القاهرة للقادمين من الخليج | د. أحمد قدري" description="مقيم في السعودية أو الكويت أو الإمارات أو قطر؟ تقويم أسنان في المهندسين بالقاهرة بمواعيد مرتبة حسب سفرك، خطة وتكلفة واضحة، وتواصل مستمر على واتساب." ld={[faqLD(GULF_FAQ), crumbLD(C(["/gulf-patients/", "لمرضى الخليج"]))]} />
      <PageHero crumbs={C(["/gulf-patients/", "لمرضى الخليج"])} eyebrow="لمرضى الخليج" title={<>ابتسامتك في القاهرة، <em>على مواعيدك أنت</em>.</>} lead="سواء كنت مقيمًا في الخليج أو تزور القاهرة بانتظام، نرتب معك رحلة علاج تناسب سفرك — بخطة واضحة وتواصل لا ينقطع." />
      <div className="container"><Reveal className="stats"><div><b>قبل وصولك</b><span>تنسيق الموعد على واتساب</span></div><div><b>من أول زيارة</b><span>خطة ومدة وتكلفة مكتوبة</span></div><div><b>بين الزيارات</b><span>تواصل مباشر مع العيادة</span></div></Reveal></div>
      <section className="section">
        <div className="container">
          <SecHead split eyebrow="كيف نرتب علاجك؟" title={<>مصمَّم <em>لمن يسافر</em>.</>} lead="وقتك في القاهرة محدود؛ لذلك ننظم كل خطوة مسبقًا." />
          <div className="why">
            {[["أرسل حالتك قبل السفر", "صور لابتسامتك وأي أشعة سابقة على واتساب تساعدنا على تجهيز زيارتك الأولى."], ["موعد محجوز عند وصولك", "نحدد موعد الكشف بما يتوافق مع أيام وجودك في القاهرة."], ["خطة تناسب جدول سفرك", "نناقش الخيار الأنسب لتكرار زياراتك، ونرتب مواعيد المتابعة مسبقًا."], ["تواصل بين الزيارات", "أي سؤال أو طارئ بسيط؟ راسلنا على واتساب ونوجهك."]].map(([h, p], i) => (
              <Reveal className="why-item" d={i} key={h}><span className="why-n">0{i + 1}</span><h3>{h}</h3><p>{p}</p></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container">
          <SecHead split eyebrow="قبل وبعد" title={<>نتائج حقيقية <em>من العيادة</em>.</>} lead="مرّر الماوس على الصورة أو المسها على الموبايل لترى الابتسامة بعد التقويم." />
          <div className="ba-grid">{CASES.map((c, i) => <Reveal key={c.id} d={i % 2}><BeforeAfter c={c} label={`نتيجة ${String(i + 1).padStart(2, "0")}`} sizes="(max-width:760px) 100vw, 50vw" /><div className="ba-cap"><b>نتيجة {String(i + 1).padStart(2, "0")}</b><span>{c.view}</span></div></Reveal>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container two top">
          <div><Reveal as="span" className="eyebrow">ماذا تُحضر معك؟</Reveal><SplitH className="h2">قائمة <em>قبل السفر</em></SplitH>
            <Reveal as="ul" className="blist mt6" d={2}><li>أي أشعة أسنان حديثة (بانوراما أو سيفالومتري) إن وُجدت</li><li>تقرير أو صور من تقويم سابق إن وُجد</li><li>قائمة بأي أدوية أو حالات صحية</li><li>تواريخ وجودك في القاهرة لتنسيق المواعيد</li></Reveal></div>
          <Reveal d={1}><Faq items={GULF_FAQ} /></Reveal>
        </div>
      </section>
      <Cta title="أرسل لنا تواريخ زيارتك القادمة للقاهرة." lead="نرتب لك موعد الكشف مسبقًا، لتصل وكل شيء جاهز." />
    </>
  );
}

/* ---------------- SMILE CHECK ---------------- */
export function SmileCheck() {
  return (
    <>
      <Seo path="/smile-check/" title="اختبار الابتسامة: هل تحتاج تقويم أسنان؟ | د. أحمد قدري" description="اختبار سريع من 4 أسئلة يساعدك على معرفة إن كنت تحتاج تقويم أسنان والخيار الأقرب لحالتك، ثم أرسل النتيجة للدكتور على واتساب." ld={[crumbLD(C(["/smile-check/", "اختبار الابتسامة"]))]} />
      <section className="phero">
        <div className="container two top">
          <div><Crumbs items={C(["/smile-check/", "اختبار الابتسامة"])} /><Reveal as="span" className="eyebrow">60 ثانية</Reveal><SplitH as="h1">هل تحتاج <em>تقويمًا</em>؟</SplitH><Reveal as="p" className="lead" d={3}>أربعة أسئلة بسيطة، ونتيجة إرشادية فورية — ثم أرسلها مباشرة للدكتور.</Reveal></div>
          <Reveal d={1}><Quiz /></Reveal>
        </div>
      </section>
      <Cta title="أنهيت الاختبار؟ أرسل نتيجتك." lead="نتيجتك تصل للدكتور كما هي على واتساب، ونرد عليك بالخطوة المناسبة." />
    </>
  );
}

/* ---------------- BOOK (wizard) ---------------- */
const CONCERNS = ["تزاحم الأسنان", "فراغات", "بروز الأسنان", "مشكلة في العضّة", "رجوع بعد تقويم سابق", "لست متأكدًا"];
const PLACES = ["مصر", "السعودية", "الكويت", "الإمارات", "قطر", "البحرين", "عُمان", "دولة أخرى"];
const WHEN = ["هذا الأسبوع", "الأسبوع القادم", "خلال زيارتي القادمة للقاهرة", "أي وقت مناسب"];
function Wizard() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ concern: [], place: "", when: "", name: "", notes: "" });
  const [err, setErr] = useState("");
  const toggle = (c) => setD((x) => ({ ...x, concern: x.concern.includes(c) ? x.concern.filter((y) => y !== c) : [...x.concern, c] }));
  const msg = ["مرحبًا د. أحمد، أرغب في حجز استشارة تقويم.", `الاسم: ${d.name}`, `مكان الإقامة: ${d.place}`, d.concern.length && `الحالة: ${d.concern.join("، ")}`, d.when && `الموعد المفضل: ${d.when}`, d.notes && `ملاحظات: ${d.notes}`].filter(Boolean).join("\n");
  const next = () => {
    if (step === 1 && !d.place) return setErr("اختر مكان إقامتك");
    if (step === 2 && !d.name.trim()) return setErr("اكتب اسمك");
    setErr(""); setStep(step + 1);
  };
  const titles = ["ما الذي تريد علاجه؟", "أين تقيم، ومتى يناسبك؟", "بياناتك", "جاهز للإرسال"];
  return (
    <div className="wizard">
      <div className="wsteps" aria-hidden="true">{["الحالة", "الموعد", "البيانات", "تأكيد"].map((t, i) => <span key={t} className={i <= step ? "on" : ""}><i />{t}</span>)}</div>
      <AnimatePresence mode="wait">
        <m.div key={step} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.3 }}>
          <p className="wtitle">{titles[step]}</p>
          {step === 0 && <div className="pick" role="group" aria-label="الحالة">{CONCERNS.map((c) => <button key={c} aria-pressed={d.concern.includes(c)} onClick={() => toggle(c)}><B />{c}</button>)}</div>}
          {step === 1 && (<>
            <div className="pick" role="group" aria-label="مكان الإقامة">{PLACES.map((c) => <button key={c} aria-pressed={d.place === c} onClick={() => setD({ ...d, place: c })}><B />{c}</button>)}</div>
            <p className="field mt6" style={{ marginBottom: ".5rem" }}><b style={{ fontWeight: 500, fontSize: "var(--t-sm)" }}>الموعد المفضل</b></p>
            <div className="pick" role="group" aria-label="الموعد المفضل">{WHEN.map((c) => <button key={c} aria-pressed={d.when === c} onClick={() => setD({ ...d, when: c })}><B />{c}</button>)}</div>
          </>)}
          {step === 2 && (<>
            <div className="field"><label htmlFor="w-name">الاسم</label><input id="w-name" autoComplete="name" value={d.name} aria-invalid={!!err && !d.name.trim()} onChange={(e) => setD({ ...d, name: e.target.value })} /></div>
            <div className="field"><label htmlFor="w-notes">ملاحظات <small>(اختياري)</small></label><textarea id="w-notes" value={d.notes} placeholder="مثال: سأكون في القاهرة من 10 إلى 20 ديسمبر" onChange={(e) => setD({ ...d, notes: e.target.value })} /></div>
          </>)}
          {step === 3 && (<>
            <div className="summary">{msg.split("\n").slice(1).map((l) => { const [k, ...v] = l.split(": "); return <span key={l}><b>{k}:</b> {v.join(": ")}</span>; })}</div>
            <a className="btn btn--wa" href={wa(msg)} target="_blank" rel="noopener"><Icon.wa /> أرسل طلب الحجز على واتساب</a>
            <p className="note mt5">لا نحفظ بياناتك على الموقع — تُرسل مباشرة في محادثة واتساب معك.</p>
          </>)}
          <p className="err" role="alert">{err}</p>
        </m.div>
      </AnimatePresence>
      <div className="wnav">
        {step > 0 ? <button className="btn btn--ghost btn--sm" onClick={() => { setErr(""); setStep(step - 1); }}>→ السابق</button> : <span />}
        {step < 3 && <button className="btn btn--primary" onClick={next}>التالي ←</button>}
      </div>
    </div>
  );
}
export function Book() {
  return (
    <>
      <Seo path="/book/" title="احجز استشارة تقويم الأسنان في المهندسين | د. أحمد قدري" description="احجز استشارة تقويم الأسنان مع د. أحمد قدري في المهندسين بالقاهرة عبر واتساب. عيادة هادئة، مواعيد دقيقة، وخطة وتكلفة واضحة." ld={[crumbLD(C(["/book/", "احجز"]))]} />
      <PageHero crumbs={C(["/book/", "احجز"])} eyebrow="احجز استشارتك" title={<>ثلاث خطوات <em>نحو ابتسامتك</em>.</>} lead="اختر، أرسل، ونؤكد موعدك على واتساب." />
      <section className="section bg-mist" style={{ paddingTop: "var(--s-8)" }}>
        <div className="container book-grid">
          <Reveal><Wizard /></Reveal>
          <Reveal d={1}>
            <div className="includes"><h3>ماذا تشمل الاستشارة الأولى؟</h3><ul className="blist"><li>فحص كامل مع أخصائي التقويم</li><li>صور للأسنان والابتسامة</li><li>شرح حالتك والخيارات المناسبة</li><li>خطتك مكتوبة: المدة المتوقعة والتكلفة كاملة</li></ul></div>
            <dl className="info">
              <div><dt>العنوان</dt><dd>{SITE.addressAr}{SITE.streetAr && <><br />{SITE.streetAr}</>}</dd></div>
              {SITE.hoursAr && <div><dt>المواعيد</dt><dd>{SITE.hoursAr}</dd></div>}
              {SITE.phone && <div><dt>اتصال</dt><dd><a href={`tel:${SITE.phone}`} dir="ltr">{SITE.phoneDisplay}</a></dd></div>}
            </dl>
            <MapBlock />
          </Reveal>
        </div>
      </section>
      <section className="section"><div className="container two top"><div><Reveal as="span" className="eyebrow">قبل الحجز</Reveal><SplitH className="h2">أسئلة <em>سريعة</em></SplitH></div><Reveal d={1}><Faq items={[
  { q: "هل طلب الحجز ملزم؟", a: "لا. رسالتك على واتساب طلب موعد فقط، ونؤكد معك الوقت المناسب قبل الزيارة." },
  { q: "ماذا أُحضر في الزيارة الأولى؟", a: "أي أشعة أسنان حديثة إن وُجدت، وقائمة بأي أدوية أو حالات صحية." },
  { q: "هل أدفع شيئًا قبل الكشف؟", a: "لا يُطلب أي دفع عبر الموقع؛ تفاصيل رسوم الكشف تصلك عند تأكيد الموعد." },
]} /></Reveal></div></section>
    </>
  );
}

/* ---------------- 404 ---------------- */
export function NotFound() {
  return (
    <>
      <Seo path="/404" title="الصفحة غير موجودة | د. أحمد قدري" description="الصفحة غير موجودة." />
      <section className="phero" style={{ minHeight: "80svh", display: "grid", alignItems: "center" }}>
        <div className="container">
          <span className="eyebrow">404</span>
          <h1>هذه السن <em>ليست في مكانها</em>.</h1>
          <p className="lead">الصفحة التي تبحث عنها غير موجودة — لكن ابتسامتك ما زالت في المكان الصحيح.</p>
          <div className="actions mt6"><Link className="btn btn--primary" to="/">العودة للرئيسية</Link><Link className="btn btn--ghost" to="/book/">احجز استشارتك</Link></div>
        </div>
      </section>
    </>
  );
}
