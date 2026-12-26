import Link from "next/link";
import {services} from "@/lib/data";
import {Reveal} from "@/components/ui";
export const metadata={title:"Services",description:"Nine cloud disciplines: architecture, DevOps, migrations, SRE, FinOps, monitoring, engineering, data pipelines, AI."};
export default function Page(){return(<div className="services-page">
<section className="events-hero industry-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Services</span></nav>
<p className="eyebrow events-eyebrow">Services</p>
<h1>Nine disciplines. <em>One accountable team.</em></h1>
<p className="events-lede">Every engagement starts with diagnosis and ends with handover your team owns — built in your cloud, documented to defend, explained in plain English.</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="/engagements" className="btn btn-outline btn-lg">See engagements</Link></div>
</div></section>
<section className="eng-cards-section"><div className="wrap">
<div className="industry-other-grid service-overview-grid">
{services.map((s,i)=><Reveal key={s.slug} delay={(i%3)*80}>
<Link href={`/services/${s.slug}`} className="industry-other-card service-card">
<span className="industry-other-pill">Discipline {String(i+1).padStart(2,"0")}</span>
<strong>{s.name}</strong><span>{s.short}</span><em>Explore →</em>
</Link></Reveal>)}
</div>
<div className="about-cta-band industry-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Start small. <em>Prove it, then build.</em></h2>
<p>Tell us the shape of the problem and pick a time — an honest read on fit within one business day.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div>
</div></section></div>);}
