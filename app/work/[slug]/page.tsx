import Link from "next/link"; import {notFound} from "next/navigation"; import {workFormats, services} from "@/lib/data"; import {FaqList,DarkCta} from "@/components/ui";
export function generateStaticParams(){return workFormats.map(w=>({slug:w.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const w=workFormats.find(x=>x.slug===slug);return{title:w?.title||"Work format",description:w?.detail};}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const w=workFormats.find(x=>x.slug===slug); if(!w) notFound();
 const others=workFormats.filter(x=>x.slug!==slug);
 return(<>
 <section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/work">Work</Link> / {w.title}</nav>
 <p className="eyebrow">{w.sector} · Anonymised format</p><h1>{w.title}</h1><p className="lede">{w.detail}</p>
 <p><Link href="/contact" className="btn btn-dark btn-lg">Book a call →</Link></p></div></section>
 <section className="section"><div className="wrap"><div className="grid2">
 <div className="card"><h2>The challenge</h2><p>{w.challenge}</p><h3>The approach</h3><ul className="check-list">{w.approach.map(a=><li key={a}>{a}</li>)}</ul></div>
 <div className="card sticky-aside"><h2>Deliverables</h2><ul className="check-list">{w.deliverables.map(a=><li key={a}>{a}</li>)}</ul><h3>Outcome</h3><p>Published outcomes require client permission and verification — no invented metrics, ever.</p>
 <p><span className="sample-tag">Sample format — confirm before publishing</span></p></div>
 </div></div></section>
 <section className="section alt"><div className="wrap"><div className="faq-layout"><div className="faq-head"><h2>Questions</h2></div>
 <FaqList items={[{q:"Is this a real client story?",a:"No — it is an anonymised engagement format for the concept. Real names, logos, and metrics appear only with written permission."},{q:"How does it start?",a:"With The Review: a fixed-scope, read-only audit ending in written findings and a ranked roadmap."},{q:"What does handover look like?",a:"Runbooks, training, and documentation in plain English, so capability stays in-house."}]}/></div>
 </div></section>
 <section className="section"><div className="wrap"><h2>Other formats</h2><div className="grid3">
 {others.map(o=><Link key={o.slug} className="card" href={`/work/${o.slug}`}><p className="eyebrow">{o.sector}</p><h3>{o.title}</h3><p>{o.detail}</p><span className="text-link">See format →</span></Link>)}
 </div><p style={{marginTop:24}}><Link className="text-link" href="/services">Related services →</Link></p></div></section><DarkCta/></>);
}
