import Link from "next/link";
import {notFound} from "next/navigation";
import {services} from "@/lib/data";
import {FaqList,Reveal} from "@/components/ui";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(x=>x.slug===slug);return{title:s?.name||"Service",description:s?.short};}
const claims:Record<string,[string,string]>={
"cloud-architecture":["Architecture you can defend. ","And operate at 3am."],
"devops-cicd-iac":["Deploys without the ","Friday-night ritual."],
"cloud-migrations":["Move in planned waves. ","Each one reversible."],
"sre-reliability":["Incidents that teach. ","Not incidents that repeat."],
"finops-cost":["Find the leak. Fix the cause. ","Keep the saving."],
"monitoring-logging":["Observability that answers. ","Not just collects."],
"software-engineering":["Senior hands for the parts ","that have to be right."],
"data-pipelines":["Pipelines that reproduce ","a result."],
"ai-agentic":["Data boundaries first. ","Then pilots that survive review."],
};
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const idx=services.findIndex(x=>x.slug===slug); const s=services[idx]; if(!s) notFound();
 const others=[1,2,3].map(n=>services[(idx+n)%services.length]);
 const claim=claims[slug]||[s.name+" ",""];
 return(<div className="services-page">
<section className="events-hero industry-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><Link href="/services">Services</Link><span aria-hidden>/</span><span aria-current="page">{s.name}</span></nav>
<p className="eyebrow events-eyebrow">Discipline {String(idx+1).padStart(2,"0")} · {s.name}</p>
<h1>{claim[0]}<em>{claim[1]}</em></h1>
<p className="events-lede">{s.short} {s.pain} Wavelette fixes the cause in your cloud, documents as it goes, and hands over evidence your reviewers can sign.</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="/engagements" className="btn btn-outline btn-lg">See engagements</Link></div>
</div></section>
<section className="about-main industry-detail-main"><div className="wrap about-two-col">
<Reveal><div className="about-prose">
<h2>What changes</h2>
<ul className="about-ticks industry-ticks">
<li>{s.outcome}</li>
<li>Decisions recorded as they are made — reviewers, finance, and engineers sign the same page</li>
<li>Capability left in-house: runbooks, training, and plain-English documentation</li>
</ul>
<h2>What&rsquo;s included</h2>
<ul className="about-ticks industry-ticks">{s.deliverables.map(d=><li key={d}>{d}</li>)}</ul>
<blockquote className="service-quote">{s.outcome}</blockquote>
<h2>A good fit</h2>
<ul className="about-ticks industry-ticks">
<li>{s.pain}</li>
<li>Sensitive data or real audit pressure behind the work</li>
<li>A named owner and a decision to make</li>
</ul>
<h2>Questions, answered straight</h2>
<FaqList items={[
{q:"How does this start?",a:"With The Review: read-only discovery, ranked findings, and a costed plan before any build commitment. Sample from $1,500*, credited toward a build."},
{q:"Do you work in our cloud accounts?",a:"Yes — built in your cloud, under your keys and access controls, through your approval process, with decision records throughout."},
{q:"What does handover look like?",a:"Runbooks, training, and documentation in plain English, so capability stays in-house after we leave. No lock-in, no hostage architecture."},
]}/>
</div></Reveal>
<aside className="about-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<h2>Start with <em>The Review.</em></h2>
<p>Read-only assessment of platform, bill, and obligations. Written findings, ranked — credited toward any build that follows.</p>
<ul className="about-aside-ticks"><li>Week 1–2 · Fixed fee</li><li>Sample from $1,500*</li><li>NDA on request</li></ul>
<Link href="/contact" className="btn btn-mint btn-lg about-aside-btn">Request a review →</Link>
</aside>
</div>
<div className="wrap industry-other-wrap">
<p className="eyebrow">Related disciplines</p>
<h2 className="industry-other-h2">Often needed<br/><em>alongside</em></h2>
<div className="industry-other-grid service-related-grid">{others.map(o=>(
<Link key={o.slug} href={`/services/${o.slug}`} className="industry-other-card">
<span className="industry-other-pill">Discipline {String(services.indexOf(o)+1).padStart(2,"0")}</span>
<strong>{o.name}</strong><span>{o.short}</span><em>Explore →</em>
</Link>))}</div>
<div className="about-cta-band industry-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Start small. <em>Prove it, then build.</em></h2>
<p>Tell us the shape of the problem and pick a time — an honest read on fit within one business day.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div>
</div></section></div>);}
