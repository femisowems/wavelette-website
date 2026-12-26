import Link from "next/link"; import {notFound} from "next/navigation"; import {posts} from "@/lib/data";
export function generateStaticParams(){return posts.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=posts.find(x=>x.slug===slug);return{title:p?.title||"Article",description:p?.excerpt};}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const p=posts.find(x=>x.slug===slug); if(!p) notFound();
 const related=posts.filter(x=>x.slug!==slug).slice(0,3);
 return(<>
 <section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/blog">Insights</Link> / {p.category}</nav>
 <p className="eyebrow">{p.category} · {p.read} · {p.date}{p.status==="Scheduled"?" · Scheduled — coming soon (preview)":""}</p><h1 style={{maxWidth:"18em"}}>{p.title}</h1>
 <p className="lede">{p.excerpt}</p><p className="author-row"><span className="avatar" aria-hidden>MF</span><span><strong>Marissa Fisher</strong><br/>Founder &amp; Cloud Architect, Wavelette · Sample article for this concept</span></p></div></section>
 <section className="section"><div className="wrap"><div className="article-layout">
 <aside className="toc"><h3>On this page</h3><ol>{p.headings.map((h,i)=><li key={h}><a href={`#s${i}`}>{h}</a></li>)}</ol></aside>
 <article className="article">{p.body.map((para,i)=><div key={i} id={`s${i}`}><h2>{p.headings[i]}</h2><p>{para}</p></div>)}<blockquote className="article-quote">Serious infrastructure, plain English — documented to defend.</blockquote><p><Link className="text-link" href="/blog">← All notes from the field</Link></p>
 <p><Link href="/contact" className="btn btn-mint">Talk through your version →</Link></p></article>
 </div></div></section>
 <section className="section alt"><div className="wrap"><p className="eyebrow">Keep reading</p><h2>Related notes</h2><div className="grid3">
 {related.map(r=><Link key={r.slug} href={`/blog/${r.slug}`} className={`card post-card${r.status==="Scheduled"?" scheduled":""}`}>{r.status==="Scheduled" && <span className="sched-badge">Scheduled · {r.date}</span>}<p className="p-meta"><span>{r.category}</span><span aria-hidden>·</span><span>{r.date}</span><span aria-hidden>·</span><span>{r.read} read</span></p><h3>{r.title}</h3><p className="post-excerpt">{r.excerpt}</p><span className="card-go">{r.status==="Scheduled"?"Preview the note":"Read the note"} <span aria-hidden>→</span></span></Link>)}
 </div></div></section></>);}
