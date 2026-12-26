import Link from "next/link";
import {Reveal} from "@/components/ui";
import {engagements,pricingNote} from "@/lib/data";
export const metadata={title:"Engagements & Pricing"};
export default function Page(){return(<div className="engagements-page">
<section className="events-hero industry-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Engagements</span></nav>
<p className="eyebrow events-eyebrow">Engagements</p>
<h1>Three ways to begin. <em>Start with the smallest.</em></h1>
<p className="eng-sample-pill">Sample pricing — confirmed in writing before engagement</p>
<p className="events-lede">Fixed-scope first. No retainer required to find out what you need — begin with a read-only review, prove the value, then decide what deserves building.</p>
</div></section>
<section className="eng-cards-section"><div className="wrap">
<div className="eng-cards">{engagements.map((e,i)=>(
<Reveal key={e.name} delay={i*90}><article className={`eng-card${e.featured?" featured":""}`}>
<span className="eng-accent" aria-hidden="true"/>
<p className="eyebrow eng-eyebrow">{e.eyebrow}</p>
<h2>{e.name}</h2>
<p className="eng-desc">{e.desc}</p>
<ul className="about-ticks eng-ticks">{e.features.map(f=><li key={f}>{f}</li>)}</ul>
<div className="eng-foot">
<p className="eng-price">{e.price}</p>
<Link href="/contact" className={`btn btn-lg ${e.featured?"btn-mint":"btn-outline"}`}>{e.cta}{e.featured?" →":""}</Link>
</div>
</article></Reveal>))}</div>
<p className="pricing-note eng-note">{pricingNote}</p>
</div></section>
<section className="about-main eng-main"><div className="wrap about-two-col">
<Reveal><div className="about-prose">
<h2>How pricing stays honest</h2>
<p>Every engagement is scoped and priced in writing before work begins. The Review is a fixed fee, credited toward any build that follows. Builds are priced to a defined outcome — no open-ended meter, no percentage-of-savings billing, ever.</p>
<p>If scope grows, it is re-scoped and re-priced in the open, before the extra work starts. You approve the number or the work does not happen.</p>
<h2>What the first call decides</h2>
<ul className="about-ticks industry-ticks">
<li>Whether Wavelette is the right fit — said plainly, either way</li>
<li>Which tier fits the problem: review, build, or retainer</li>
<li>The shape of the first scope and what evidence it will produce</li>
<li>Access, NDA, and timing — read-only first, under your controls</li>
</ul>
<h2>Fit / not fit</h2>
<p><strong>Good fit:</strong> sensitive data, real audit pressure, a named owner, and a decision to make. <strong>Not a fit:</strong> staff augmentation by the hour, “just make it work” with no documentation, or compliance badges instead of evidence.</p>
</div></Reveal>
<aside className="about-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<h2>Not sure <em>which tier?</em></h2>
<p>Start with The Review. It is read-only, fixed-fee, and credited toward any build — the smallest honest way to find out what you actually need.</p>
<ul className="about-aside-ticks"><li>Week 1–2 · Fixed fee</li><li>Sample from $1,500*</li><li>NDA on request</li></ul>
<Link href="/contact" className="btn btn-mint btn-lg about-aside-btn">Book an introductory call →</Link>
</aside>
</div>
<div className="wrap"><div className="about-cta-band industry-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Start small. <em>Prove it, then build.</em></h2>
<p>Tell us the shape of the problem and pick a time — an honest read on fit within one business day.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div></div></section></div>);}
