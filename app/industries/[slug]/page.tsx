import Link from "next/link"; import {notFound} from "next/navigation"; import {industries,services} from "@/lib/data";
import {DarkCta} from "@/components/ui";
export function generateStaticParams(){return industries.map(i=>({slug:i.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const i=industries.find(x=>x.slug===slug);return{title:i?.name||"Industry",description:i?.short};}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const ind=industries.find(x=>x.slug===slug); if(!ind) notFound();
 return(<>
 <section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/industries">Industries</Link> / {ind.name}</nav>
 <p className="eyebrow">Industry</p><h1>{ind.name}</h1><p className="lede">{ind.short}</p>
 <p><Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link></p></div></section>
 <section className="section"><div className="wrap"><div className="grid2">
 <div className="card"><h2>What we build</h2><ul>{ind.points.map(p=><li key={p} style={{margin:"10px 0"}}>{p}</li>)}</ul></div>
 <div className="card sticky-aside"><h2>Precise language</h2><p>{ind.note}</p></div>
 </div></div></section>
 <section className="section alt"><div className="wrap"><h2>Relevant services</h2><div className="grid3">
 {services.slice(0,3).map(s=><Link key={s.slug} className="card" href={`/services/${s.slug}`}><h3>{s.name}</h3><p>{s.short}</p><span className="text-link">Explore →</span></Link>)}
 </div></div></section><DarkCta/></>);}