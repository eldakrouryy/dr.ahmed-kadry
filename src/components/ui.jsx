import { useState, useId } from "react";
import { Link } from "react-router";
import { m, AnimatePresence } from "motion/react";

export const Icon = {
  wa: (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3M12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.9 1.9 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8M20.4 3.6C18.2 1.3 15.2 0 12 0 5.5 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7c1.7.9 3.7 1.4 5.7 1.4 6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.2" /></svg>,
  phone: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...p}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></svg>,
  star: (p) => <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...p}><path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" /></svg>,
  play: (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M7 4.5v15l13-7.5z" /></svg>,
  search: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  fb: (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22z" /></svg>,
  ig: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg>,
  tt: (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.8a5.7 5.7 0 1 0 4.9 5.6V9.2a7.3 7.3 0 0 0 4.3 1.4V7.5a4.3 4.3 0 0 1-3.2-1.7" /></svg>,
};
export const B = () => <span className="bicon" aria-hidden="true" />;
export const Logo = ({ className = "" }) => <span className={`logo-mark ${className}`} aria-hidden="true" />;

const SMALL = new Set(["doctor-portrait", "doctor-office", "case-1-before", "case-1-during", "case-2-before", "case-2-during", "case-3-before", "case-3-during", "case-4-before", "case-4-during"]);
export function Pic({ name, alt = "", eager, sizes = "100vw", style, className }) {
  return (
    <picture>
      <source srcSet={SMALL.has(name) ? `/assets/img/${name}-640.webp 640w, /assets/img/${name}.webp 1100w` : `/assets/img/${name}.webp`} sizes={sizes} type="image/webp" />
      <img src={`/assets/img/${name}.jpg`} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" sizes={sizes} style={style} className={className} />
    </picture>
  );
}

/** Fade-up on enter. `d` = stagger index. */
export function Reveal({ as = "div", d = 0, y = 24, children, className, style, ...rest }) {
  const M = m[as];
  return (
    <M className={className} style={style} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.9, delay: d * 0.08, ease: [0.22, 1, 0.36, 1] }} {...rest}>
      {children}
    </M>
  );
}

/** Heading that reveals word by word. */
export function SplitH({ as = "h2", className, children }) {
  const T = m[as];
  const words = [];
  let i = 0;
  const walk = (node, em) => {
    if (typeof node === "string") node.split(/(\s+)/).forEach((w) => { if (!w) return; words.push(/^\s+$/.test(w) ? w : { w, em, i: i++ }); });
    else if (Array.isArray(node)) node.forEach((n) => walk(n, em));
    else if (node?.props) walk(node.props.children, node.type === "em" || em);
  };
  walk(children, false);
  const label = words.map((x) => (typeof x === "string" ? x : x.w)).join("");
  return (
    <T className={className} aria-label={label} initial="h" whileInView="v" viewport={{ once: true, margin: "0px 0px -10% 0px" }}>
      {words.map((x, k) => typeof x === "string" ? x : (
        <span key={k} aria-hidden="true" style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: ".12em", marginBottom: "-.12em" }}>
          <m.span style={{ display: "inline-block" }} variants={{ h: { y: "110%" }, v: { y: 0, transition: { duration: 0.9, delay: x.i * 0.055, ease: [0.22, 1, 0.36, 1] } } }}>
            {x.em ? <em>{x.w}</em> : x.w}
          </m.span>
        </span>
      ))}
    </T>
  );
}

export function SecHead({ eyebrow, title, lead, split, center, children }) {
  return (
    <div className={`sec-head${split ? " sec-head--split" : ""}${center ? " sec-head--center" : ""}`}>
      <div>
        {eyebrow && <Reveal as="span" className="eyebrow">{eyebrow}</Reveal>}
        <SplitH className="h2">{title}</SplitH>
      </div>
      {(lead || children) && <Reveal d={2}>{lead && <p className="lead">{lead}</p>}{children}</Reveal>}
    </div>
  );
}

export function Crumbs({ items }) {
  return (
    <ol className="crumbs" aria-label="مسار التنقل">
      {items.map(([to, t], i) => <li key={to}>{i < items.length - 1 ? <Link to={to}>{t}</Link> : <span aria-current="page">{t}</span>}</li>)}
    </ol>
  );
}

export function PageHero({ eyebrow, title, lead, crumbs, children, className = "" }) {
  return (
    <section className={`phero ${className}`}>
      <div className="container">
        <Crumbs items={crumbs} />
        <Reveal as="span" className="eyebrow">{eyebrow}</Reveal>
        <SplitH as="h1">{title}</SplitH>
        {lead && <Reveal as="p" className="lead" d={3}>{lead}</Reveal>}
        {children}
      </div>
    </section>
  );
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="faq">
      {items.map((f, i) => (
        <div className={`faq-item${open === i ? " open" : ""}`} key={f.q}>
          <h3 style={{ margin: 0 }}>
            <button className="faq-q" aria-expanded={open === i} aria-controls={`${id}-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}<span className="faq-ic" aria-hidden="true" />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === i && (
              <m.div id={`${id}-${i}`} className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <p>{f.a}</p>
              </m.div>
            )}
          </AnimatePresence>
          {open !== i && <div id={`${id}-${i}`} hidden><p>{f.a}</p></div>}
        </div>
      ))}
    </div>
  );
}

export const Stars = ({ n = 5 }) => <div className="stars" aria-label={`${n} من 5`}>{Array.from({ length: n }, (_, i) => <Icon.star key={i} />)}</div>;
