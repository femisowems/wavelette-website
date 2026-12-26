import Link from "next/link"; import {notFound} from "next/navigation"; import {services} from "@/lib/data"; import {FaqList,DarkCta} from "@/components/ui";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(x=>x.slug===slug);return{title:s?.name||"Service",description:s?.short};}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const s=services.find(x=>x.slug===slug); if(!s) notFound();
 const others=services.filter(x=>x.slug!==slug).slice(0,3);
 return(<>
 <section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {s.name}</nav>
 <p className="eyebrow">Service</p><h1>{s.name}</h1><p className="lede">{s.short}</p>
 <p><Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link></p></div></section>
 <section className="section"><div className="wrap"><div className="grid2">
 <div className="card"><h2>The problem</h2><p>{s.pain}</p><h3>Outcome</h3><p>{s.outcome}</p></div>
 <div className="card sticky-aside"><h2>What you get</h2><ul>{s.deliverables.map(d=><li key={d} style={{margin:"10px 0"}}>{d}</li>)}</ul>
 <p><span className="sample-tag">Sample pricing on Engagements</span></p><Link className="text-link" href="/engagements">See engagements →</Link></div>
 </div></div></section>
 <section className="section alt"><div className="wrap"><div className="faq-layout"><div className="faq-head"><h2>Questions</h2></div>
 <FaqList items={[{q:"How does this start?",a:"With a fixed-scope diagnostic: read-only discovery, ranked findings, and a costed plan before any build commitment."},{q:"Do you work in our cloud accounts?",a:"Yes — under your access controls, through your approval process, with decision records throughout."},{q:"What does handover look like?",a:"Runbooks, training, and documentation in plain English, so capability stays in-house."}]}/></div>
 </div></section>
 <section className="section"><div className="wrap"><h2>Related services</h2><div className="grid3">
 {others.map(o=><Link key={o.slug} className="card" href={`/services/${o.slug}`}><h3>{o.name}</h3><p>{o.short}</p><span className="text-link">Explore →</span></Link>)}
 </div></div></section><DarkCta/></>);}