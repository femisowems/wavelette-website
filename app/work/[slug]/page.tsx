import Link from "next/link";
import {notFound} from "next/navigation";
import {workFormats} from "@/lib/data";
import {Reveal} from "@/components/ui";
export function generateStaticParams(){return workFormats.map(w=>({slug:w.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const w=workFormats.find(x=>x.slug===slug);return{title:w?.title||"Work format",description:w?.detail};}
type Detail={tags:string[];h1:[string,string,string];lede:string;challenge:string[];outcome:string[];card:string};
const details:Record<string,Detail>={
 "regulated-data-platform":{tags:["Health & clinical","Architecture"],h1:["Sensitive data, ","evidence included."," No scramble."],lede:"An anonymised engagement format: sensitive data lands encrypted with provenance, least-privilege access, and evidence packs assembled as work happens — so reviewers see the system, not a reconstruction of it.",challenge:["Sensitive data with growing audit pressure","A platform nobody could fully explain to reviewers","Access that only ever grew, with reviews assembled by hand"],outcome:["A platform reviewers can read without a translator","Access reviews on a cadence, not a scramble","No invented metrics — outcomes publish only with permission"],card:"Sensitive data lands encrypted with provenance, least-privilege access, and evidence packs assembled as work happens."},
 "cloud-cost-reset":{tags:["FinOps","Cost optimisation"],h1:["A bill finance ","can actually read."," No mystery line items."],lede:"An anonymised engagement format: tagged spend, budgets, and unit economics leadership can follow — ranked findings first, fixed fee, never percentage-of-savings billing.",challenge:["A bill climbing every month, unexplained line by line","Spend with no owner and no showback","Idle resources nobody remembered switching on"],outcome:["Every line item owned, tagged, and explainable","Budgets and alerts before the invoice, not after","No invented savings figures — findings ranked, in writing"],card:"Tagged spend, budgets, and a bill finance can actually read — ranked findings, fixed fee."},
 "ai-ready-foundations":{tags:["AI & agentic","Data boundaries"],h1:["Data boundaries first. ","Pilots that survive review.",""],lede:"An anonymised engagement format: data boundaries and evals before pilots, so AI features reach production with guardrails, a cost model, and evidence leadership can sign.",challenge:["An AI demo that worked and a production path that didn't","Data-boundary questions blocking every review","No evals, no cost model, no go / no-go criteria"],outcome:["A clear go / no-go recommendation, in writing","Guardrails and evals leadership can actually read","No invented impact claims — measured like any other system"],card:"Data boundaries first, then pilots that survive review — evals, guardrails, cost model."},
};
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const w=workFormats.find(x=>x.slug===slug); const d=details[slug];
 if(!w||!d) notFound();
 const others=workFormats.filter(x=>x.slug!==slug);
 return(<div className="work-page">
<section className="events-hero industry-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><Link href="/work">Work</Link><span aria-hidden>/</span><span aria-current="page">{w.title}</span></nav>
<div className="work-tag-pills">{d.tags.map(t=><span key={t} className="industry-other-pill">{t}</span>)}</div>
<h1>{d.h1[0]}<em>{d.h1[1]}</em>{d.h1[2]}</h1>
<p className="events-lede">{d.lede}</p>
<p className="work-sample-pill"><span aria-hidden>●</span> Anonymised sample format — client names &amp; metrics only with written permission</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="/work" className="btn btn-outline btn-lg">All work formats</Link></div>
</div></section>
<section className="about-main industry-detail-main"><div className="wrap about-two-col">
<Reveal><div className="about-prose">
<h2>The challenge</h2>
<ul className="about-ticks industry-ticks">{d.challenge.map(pt=><li key={pt}>{pt}</li>)}</ul>
<h2>The approach</h2>
<ul className="about-ticks industry-ticks">{w.approach.map(pt=><li key={pt}>{pt}</li>)}</ul>
<h2>Deliverables</h2>
<ul className="about-ticks industry-ticks">{w.deliverables.map(pt=><li key={pt}>{pt}</li>)}</ul>
<h2>The outcome</h2>
<ul className="about-ticks industry-ticks">{d.outcome.map(pt=><li key={pt}>{pt}</li>)}</ul>
</div></Reveal>
<aside className="about-aside industry-review-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<h2>A similar <em>pressure point?</em></h2>
<p>Start with The Review: read-only, fixed-fee, written findings ranked — credited toward any build that follows.</p>
<ul className="about-aside-ticks"><li>Week 1–2 · Fixed fee</li><li>Sample from $1,500*</li><li>NDA on request</li></ul>
<Link href="/contact" className="btn btn-mint btn-lg about-aside-btn">Request a review →</Link>
</aside>
</div>
<div className="wrap industry-other-wrap">
<p className="eyebrow">More formats</p>
<h2 className="industry-other-h2">Other shapes<br/><em>of work</em></h2>
<div className="industry-other-grid">{others.map(o=>{const od=details[o.slug];return(
<Link key={o.slug} href={`/work/${o.slug}`} className="industry-other-card">
<span className="work-tag-pills">{od.tags.map(t=><span key={t} className="industry-other-pill">{t}</span>)}</span>
<strong>{o.title}</strong><span>{od.card}</span><em>See format →</em>
</Link>);})}</div>
<div className="about-cta-band industry-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Tell us the shape <em>of the problem.</em></h2>
<p>Thirty minutes, no pitch deck — an honest read on fit and the next step we would recommend.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div>
</div></section></div>);
}
