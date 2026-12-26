import Link from "next/link";
import {workFormats} from "@/lib/data";
import {Reveal} from "@/components/ui";
export const metadata={title:"Work"};
const tags:Record<string,string[]>={"regulated-data-platform":["Health & clinical","Architecture"],"cloud-cost-reset":["FinOps","Cost optimisation"],"ai-ready-foundations":["AI & agentic","Data boundaries"]};
export default function Page(){return(<div className="work-overview-page">
<section className="events-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Work</span></nav>
<p className="eyebrow events-eyebrow">Work</p>
<h1>Work stories, <em>published with permission.</em></h1>
<p className="events-lede">Anonymised engagement formats. Client names, logos, and metrics appear only with written permission — nothing here is invented.</p>
<p className="work-sample-pill"><span aria-hidden>●</span> Anonymised sample formats — confirm before publishing</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link></div>
</div></section>
<section className="mockup-main"><div className="wrap">
<div className="industry-card-grid">
{workFormats.map((w,n)=><Reveal key={w.slug} delay={n*70}><Link href={`/work/${w.slug}`} className="industry-overview-card">
<span className="work-tag-pills">{tags[w.slug].map(t=><span key={t} className="industry-other-pill">{t}</span>)}</span>
<strong>{w.title}</strong><span>{w.detail}</span><em>See format →</em>
</Link></Reveal>)}
</div>
<div className="about-two-col mockup-two-col">
<Reveal><div className="about-prose">
<h2>Honest by default</h2>
<p>Every format here is anonymised. Real names, logos, and metrics appear only with written permission and verification — a consultancy that invents proof cannot be trusted with evidence.</p>
<h2>How it starts</h2>
<p>With The Review: a fixed-scope, read-only audit ending in written findings and a ranked roadmap. Handover means runbooks, training, and documentation in plain English, so capability stays in-house.</p>
</div></Reveal>
<aside className="about-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<h2>A similar <em>pressure point?</em></h2>
<p>Describe the problem in two minutes and pick a time. We will recommend the smallest step that removes the pressure.</p>
<ul className="about-aside-ticks"><li>Reply within 1 business day</li><li>NDA on request</li><li>No sales sequence</li></ul>
<Link href="/contact" className="btn btn-mint btn-lg about-aside-btn">Book an introductory call →</Link>
</aside>
</div>
<div className="about-cta-band mockup-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Tell us the shape <em>of the problem.</em></h2>
<p>Thirty minutes, no pitch deck — an honest read on fit and the next step we would recommend.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div>
</div></section></div>);}
