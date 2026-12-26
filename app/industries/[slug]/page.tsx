import Link from "next/link";
import {notFound} from "next/navigation";
import {industries} from "@/lib/data";
import {Reveal} from "@/components/ui";
export function generateStaticParams(){return industries.map(i=>({slug:i.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const i=industries.find(x=>x.slug===slug);return{title:i?.name||"Industry",description:i?.short};}
type Detail={num:string;crumb:string;h1:[string,string,string];lede:string;pressure:string[];build:string[];evidence:string[];engagement:string;card:string;explore:string};
const details:Record<string,Detail>={
 health:{num:"01",crumb:"Health & Clinical Teams",h1:["Sensitive data. ","Defensible controls."," No translator required."],lede:"Patient and operational data carries obligations that outlive any single project. Wavelette builds HIPAA-aligned architecture on BAA-covered services — access reviews compliance can sign, pipelines that reproduce a result, and documentation written for the people holding the audit checklist.",pressure:["Access only ever grows — joiners accumulate permissions nobody removes","Audit evidence is assembled by hand, weeks after the work happened","Clinical, lab, and operational pipelines each keep their own rules"],build:["BAA-covered cloud services, configured deliberately","Least-privilege access with scheduled, owner-led reviews","Pipelines for clinical, lab, and operational data with lineage","Plain-English documentation for compliance reviews"],evidence:["Audit trails and access-review records collected as work happens","Decision records: what changed, why, and who approved it","Evidence packs your compliance lead can sign without a translator"],engagement:"Health work usually starts with a read-only Review of architecture, access, and cost, then a Build for the one platform or pipeline everything depends on. Retainers suit teams facing recurring reviews.",card:"Patient and operational data handled under HIPAA-aligned controls, on BAA-covered services, with access reviews your compliance lead can sign without a translator.",explore:"Explore Health"},
 research:{num:"02",crumb:"Research & Genomics",h1:["Burst compute. ","Reproducible results."," No permanent bill."],lede:"Research infrastructure has two failure modes: the pipeline only one person can run, and the cluster nobody remembered to switch off. Wavelette builds versioned, observable pipelines on infrastructure that grows for analysis bursts and releases itself when the deadline passes — with cost per study visible before it runs.",pressure:["A key pipeline lives on one laptop, in one head, or in an undocumented notebook","Compute spend spikes for deadlines and never returns to baseline","A result must be re-derived months later — for publication, a funder, or a dispute"],build:["Versioned pipelines with reproducible environments and recorded parameters","Scheduled, observable runs with data-quality checks at ingest","Burst capacity that scales up for analysis and down to near-zero between studies","Cost-per-run and cost-per-study reporting finance and PIs can both read"],evidence:["Provenance records: inputs, code version, and outputs for every run","Access controls appropriate to cohort and consent obligations","Runbooks so a new researcher can operate the platform in week one"],engagement:"Research work usually starts with a pipeline audit inside The Review, then a Build for the one pipeline everything depends on. Retainers suit labs running continuous studies.",card:"Versioned, observable pipelines on burst infrastructure that releases itself — results you can re-derive, cost per study visible before it runs.",explore:"Explore Research"},
 regulated:{num:"03",crumb:"Regulated & Enterprise-Bound Teams",h1:["Audit-heavy by default. ","Evidence by design."," No scramble."],lede:"Enterprise security teams ask hard questions before the deal depends on the answers. Wavelette builds the platform story they demand — least-privilege access, decision records, and review-ready documentation — before the procurement call, not during it.",pressure:["Security questionnaires arrive before the platform story exists","Change evidence lives in chat threads and closed tickets","Retention, residency, and key management were decided by default"],build:["Least-privilege access and segregation of duties","Retention, residency, and key-management design","Decision records and change evidence by default","Review-ready documentation packs, maintained as you build"],evidence:["Evidence assembled as a by-product of engineering, not an audit scramble","Access reviews and change records reviewers can actually read","Precise language: controls named, scoped, and shown — never oversold"],engagement:"Regulated work usually starts with The Review — a read-only read on architecture, access, and evidence — then a Build scoped to the gaps enterprise reviewers will find first.",card:"The platform story enterprise security teams demand — built before the deal depends on it, not during the procurement call.",explore:"Explore Regulated"},
};
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const ind=industries.find(x=>x.slug===slug); const d=details[slug]; if(!ind||!d) notFound();
 const others=industries.filter(i=>i.slug!==slug);
 return(<div className="industries-page">
<section className="events-hero industry-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><Link href="/industries">Industries</Link><span aria-hidden>/</span><span aria-current="page">{d.crumb}</span></nav>
<p className="eyebrow events-eyebrow">Industry {d.num}</p>
<h1>{d.h1[0]}<em>{d.h1[1]}</em>{d.h1[2]}</h1>
<p className="events-lede">{d.lede}</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="/services" className="btn btn-outline btn-lg">See services</Link></div>
</div></section>
<section className="about-main industry-detail-main"><div className="wrap about-two-col">
<Reveal><div className="about-prose">
<h2>The pressure</h2>
<ul className="about-ticks industry-ticks">{d.pressure.map(pt=><li key={pt}>{pt}</li>)}</ul>
<h2>What we build</h2>
<ul className="about-ticks industry-ticks">{d.build.map(pt=><li key={pt}>{pt}</li>)}</ul>
<h2>Evidence, assembled as we go</h2>
<ul className="about-ticks industry-ticks">{d.evidence.map(pt=><li key={pt}>{pt}</li>)}</ul>
<h2>How an engagement usually runs</h2>
<p>{d.engagement}</p>
</div></Reveal>
<aside className="about-aside industry-review-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<h2>Start with <em>The Review.</em></h2>
<p>Read-only assessment of platform, bill, and obligations. Written findings, ranked — credited toward any build that follows.</p>
<ul className="about-aside-ticks"><li>Week 1–2 · Fixed fee</li><li>Sample from $1,500*</li><li>NDA on request</li></ul>
<Link href="/contact" className="btn btn-mint btn-lg about-aside-btn">Request a review →</Link>
</aside>
</div>
<div className="wrap industry-other-wrap">
<p className="eyebrow">Other industries</p>
<h2 className="industry-other-h2">Same standard,<br/><em>different rulebook</em></h2>
<div className="industry-other-grid">{others.map(o=>{const od=details[o.slug];return(
<Link key={o.slug} href={`/industries/${o.slug}`} className="industry-other-card">
<span className="industry-other-pill">Industry {od.num}</span>
<strong>{od.crumb}</strong><span>{od.card}</span><em>{od.explore} →</em>
</Link>);})}</div>
<div className="about-cta-band industry-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Ready when the reviewers are. <em>Before they ask.</em></h2>
<p>Tell us the shape of the problem and pick a time — an honest read on fit within one business day.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div>
</div></section></div>);}
