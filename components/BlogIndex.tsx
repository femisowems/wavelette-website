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
    <div className="grid3 blog-grid">{list.map(p=><Link key={p.slug} href={`/blog/${p.slug}`} className={`card post-card${p.status==="Scheduled"?" scheduled":""}`}>
      {p.status==="Scheduled" && <span className="sched-badge">Scheduled · {p.date}</span>}
      <p className="p-meta"><span>{p.category}</span><span aria-hidden>·</span><span>{p.date}</span><span aria-hidden>·</span><span>{p.read} read</span></p>
      <h3>{p.title}</h3><p className="post-excerpt">{p.excerpt}</p>
      <span className="card-go">{p.status==="Scheduled"?"Preview the note":"Read the note"} <span aria-hidden>→</span></span>
    </Link>)}</div>}
  </>);
}
