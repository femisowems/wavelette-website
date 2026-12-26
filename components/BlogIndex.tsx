"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { posts } from "@/lib/data";
export default function BlogIndex(){
  const cats=["All",...Array.from(new Set(posts.map(p=>p.category)))];
  const [cat,setCat]=useState("All"); const [q,setQ]=useState("");
  const list=useMemo(()=>posts.filter(p=>(cat==="All"||p.category===cat)&&(p.title+p.excerpt).toLowerCase().includes(q.toLowerCase())),[cat,q]);
  return (<>
    <div className="blog-tools">
      <div className="chips" role="group" aria-label="Category">{cats.map(c=><button key={c} aria-pressed={cat===c} className={cat===c?"chip on":"chip"} onClick={()=>setCat(c)}>{c}</button>)}</div>
      <label className="search">Search<input type="search" inputMode="search" autoComplete="off" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search notes…"/></label>
    </div>
    {list.length===0 ? <p>No notes match that yet. Try another category — or ask us the question directly on a call.</p> :
    <div className="grid3">{list.map(p=><article key={p.slug} className="card post-card">
      <p className="eyebrow">{p.category} · {p.read}{p.status==="Scheduled"?" · Scheduled — coming soon":""}</p><h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
      <p>{p.excerpt}</p><p className="hint">{p.status==="Scheduled"?`Scheduled · ${p.date} · Previewable in this concept`:p.date}</p><Link className="text-link" href={`/blog/${p.slug}`}>Read the note →</Link>
    </article>)}</div>}
  </>);
}
