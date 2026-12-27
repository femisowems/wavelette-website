"use client";
import { useEffect, useRef, useState, ReactNode } from "react";
export function Reveal({children,delay=0}:{children:ReactNode;delay?:number}){
  const ref=useRef<HTMLDivElement>(null); const [on,setOn]=useState(false);
  useEffect(()=>{ const el=ref.current; if(!el) return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){setOn(true);return;}
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setOn(true);io.disconnect();}}),{threshold:.12});
    io.observe(el); return ()=>io.disconnect(); },[]);
  return <div ref={ref} className={`reveal${on?" on":""}`} style={{transitionDelay:`${delay}ms`}}>{children}</div>;
}
export function CountUp({to,suffix=""}:{to:number;suffix?:string}){
  // Final value renders first (SSR/no-JS/crawlers/screenshots); counting is
  // enhancement only, and only for elements starting below the fold.
  const ref=useRef<HTMLSpanElement>(null); const [v,setV]=useState(to);
  useEffect(()=>{ const el=ref.current; if(!el||to===0) return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if(el.getBoundingClientRect().top<innerHeight) return;
    setV(0);
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ io.disconnect();
      const t0=performance.now(); const tick=(t:number)=>{ const p=Math.min(1,(t-t0)/1200); setV(Math.round(to*(1-Math.pow(1-p,3)))); if(p<1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    }}),{threshold:.4}); io.observe(el); return ()=>io.disconnect(); },[to]);
  return <span ref={ref}>{v.toLocaleString("en-US")}{suffix}</span>;
}
export function FaqList({items}:{items:{q:string;a:string;group?:string}[]}){
  const [open,setOpen]=useState<number|null>(0);
  return <div className="faq">{items.map((f,i)=>(
    <div key={i} className={`faq-item${open===i?" open":""}`}>
      <button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}><span>{f.q}</span><span className="faq-icon" aria-hidden>{open===i?"×":"+"}</span></button>
      <div className="faq-body" hidden={open!==i}><p>{f.a}</p></div>
    </div>))}</div>;
}
export function StickyCta(){
  const [show,setShow]=useState(false); const [footerSeen,setFooterSeen]=useState(false);
  useEffect(()=>{ const f=()=>setShow(scrollY>640); f(); addEventListener("scroll",f,{passive:true});
    const foot=document.querySelector(".site-footer");
    const io=foot?new IntersectionObserver(es=>es.forEach(e=>setFooterSeen(e.isIntersecting)),{rootMargin:"0px 0px -40px 0px"}):null;
    if(foot&&io) io.observe(foot);
    return ()=>{removeEventListener("scroll",f); io?.disconnect();}; },[]);
  const onContact=typeof location!=="undefined"&&location.pathname==="/contact";
  return show&&!footerSeen&&!onContact ? <a href="/contact" className="sticky-cta">Book an intro call →</a> : null;
}
export function DarkCta({title="Serious infrastructure, plain English.",text="Tell us the shape of the problem. You\u2019ll get an honest read on fit and the next step we\u2019d recommend \u2014 within 1 business day."}:{title?:string;text?:string}){
  return (<section className="section dark dark-cta"><div className="wrap dark-cta-inner">
    <div><p className="eyebrow">Start with The Review · Sample pricing</p><h2>{title}</h2><p className="dark-cta-text">{text}</p></div>
    <div className="dark-cta-action"><a href="/contact" className="btn btn-mint btn-lg">Book a call →</a>
    <p className="hint">30 minutes · No pitch deck · Read-only access first</p></div>
  </div></section>);
}
export function PipelineStrip(){
  return (<svg className="pipeline" viewBox="0 0 1200 90" role="img" aria-label="Animated pipeline diagram: ingest, transform, store, serve, observe" preserveAspectRatio="none">
    <path d="M0,45 C200,10 350,80 600,45 S1000,10 1200,45" className="pipe-line"/>
    <path d="M0,45 C200,10 350,80 600,45 S1000,10 1200,45" className="pipe-flow"/>
    {[80,330,600,870,1120].map((x,i)=><g key={i}><circle cx={x} cy={i%2?58:34} r="7" className="pipe-node"/><text x={x} y={i%2?84:16} textAnchor="middle" className="pipe-label">{["Ingest","Transform","Store","Serve","Observe"][i]}</text></g>)}
  </svg>);
}
