import Link from "next/link";
import {notFound} from "next/navigation";
import {industries,services} from "@/lib/data";
import {DarkCta,Reveal} from "@/components/ui";
export function generateStaticParams(){return industries.map(i=>({slug:i.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const i=industries.find(x=>x.slug===slug);return{title:i?.name||"Industry",description:i?.short};}
const relevant:Record<string,string[]>={health:["cloud-architecture","data-pipelines","monitoring-logging"],research:["data-pipelines","finops-cost","cloud-migrations"],regulated:["cloud-architecture","sre-reliability","devops-cicd-iac"]};
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const ind=industries.find(x=>x.slug===slug); if(!ind) notFound();
 const rel=services.filter(s=>(relevant[slug]||[]).includes(s.slug));
 const others=industries.filter(i=>i.slug!==slug);
 return(<div className="industries-page">
<section className="events-hero"><div className="wrap">
<nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><Link href="/industries">Industries</Link><span aria-hidden>/</span><span aria-current="page">{ind.name}</span></nav>
<p className="eyebrow events-eyebrow">Industry</p>
<h1>{ind.name}</h1>
<p className="events-lede">{ind.short} Senior-led delivery, built in your cloud, documented to defend.</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="/engagements" className="btn btn-outline btn-lg">See engagements</Link></div>
</div></section>
<section className="about-main industry-detail-main"><div className="wrap about-two-col">
<Reveal><div className="about-prose">
<h2>What we build</h2>
<ul className="about-ticks industry-ticks">{ind.points.map(pt=><li key={pt}>{pt}</li>)}</ul>
<h2>Precise language</h2>
<p>{ind.note}</p>
<h2>Relevant services</h2>
<div className="industry-services">{rel.map(s=><Link key={s.slug} href={`/services/${s.slug}`} className="industry-service"><strong>{s.name}</strong><span>{s.short}</span><em>Explore →</em></Link>)}</div>
</div></Reveal>
<aside className="about-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<p className="eyebrow mega-pill">The standard</p>
<h2>Documented <em>to defend.</em></h2>
<p>Every design decision recorded as it is made — so reviewers, finance, and your own engineers can all sign the same page.</p>
<ul className="about-aside-ticks"><li>Read-only access first</li><li>Your cloud, your keys</li><li>Reply within 1 business day</li></ul>
<Link href="/process" className="btn btn-mint btn-lg about-aside-btn">How we work →</Link>
<div className="industry-others"><p>Other industries</p>{others.map(o=><Link key={o.slug} href={`/industries/${o.slug}`}>{o.name} →</Link>)}</div>
</aside>
</div></section>
<DarkCta/></div>);}
