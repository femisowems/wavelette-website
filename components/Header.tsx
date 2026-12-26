"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { services, industries, posts } from "@/lib/data";

type Item={label:string;href:string;desc:string};
const menus: Record<string,{items:Item[];overview:[string,string];featureTitle:React.ReactNode;featureText:string}> = {
  Services:{items:[
      {label:"Cloud Architecture",href:"/services/cloud-architecture",desc:"Accounts, networks & data boundaries drawn for the audit you’ll face."},
      {label:"Data Pipelines",href:"/services/data-pipelines",desc:"Versioned, scheduled, observable — results you can re-derive."},
      {label:"FinOps & Cost",href:"/services/finops-cost",desc:"Tagged spend, budgets, and a bill finance can actually read."},
      {label:"AI & Agentic",href:"/services/ai-agentic",desc:"Data boundaries first, then pilots that survive review."},
      {label:"DevOps, Reliability & Migration",href:"/services",desc:"Deploys without the Friday-night ritual; phased, reversible moves."},
      {label:"Security & Platform Leadership",href:"/services",desc:"Evidence packs and fractional senior leadership."}],
    overview:["All nine disciplines →","/services"],
    featureTitle:<>The Review, <em>from $1,500*</em></>,
    featureText:"A read-only audit of architecture, cost, and reliability — written findings, ranked. Credited toward any build that follows."},
  Industries:{items:[
      {label:"Health & clinical teams",href:"/industries/health",desc:"HIPAA-aligned architecture for teams handling sensitive data."},
      {label:"Research & genomics",href:"/industries/research",desc:"Compute and data platforms for research that can't wait."},
      {label:"Regulated & enterprise-bound",href:"/industries/regulated",desc:"Defensible systems for audit-heavy environments."}],
    overview:["Industries overview →","/industries"],
    featureTitle:<>Documented <em>to defend.</em></>,
    featureText:"Every design decision recorded as it’s made — so reviewers, finance, and your own engineers can all sign the same page."},
  Insights:{items:[
      {label:"Blog — Notes from the field",href:"/blog",desc:"Short, specific notes for the person defending the decision."},
      {label:"Upcoming shows & events",href:"/events",desc:"Talks, panels & community sessions — sample listings."},
      {label:"FAQ",href:"/faq",desc:"Straight answers, before the call."}],
    overview:["Blog — Notes from the field →","/blog"],
    featureTitle:<>“HIPAA certified” <em>is not a thing.</em></>,
    featureText:"The five questions that separate HIPAA-aligned architecture from marketing copy."},
};
const order:[string,string|null][]=[["Services",null],["Industries",null],["Work","/work"],["Insights",null],["Events","/events"],["About","/about"]];
export default function Header(){
  const [open,setOpen]=useState<string|null>(null);
  const [mobile,setMobile]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const pathname=usePathname();
  const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const cancelClose=()=>{ if(closeTimer.current){clearTimeout(closeTimer.current); closeTimer.current=null;} };
  const scheduleClose=()=>{ cancelClose(); closeTimer.current=setTimeout(()=>setOpen(null),320); };
  const openMenu=(label:string)=>{ cancelClose(); setOpen(label); };
  useEffect(()=>{ const f=()=>setScrolled(window.scrollY>24); f(); addEventListener("scroll",f,{passive:true}); return ()=>removeEventListener("scroll",f); },[]);
  useEffect(()=>{ setOpen(null); setMobile(false); },[pathname]);
  useEffect(()=>{ const f=(e:KeyboardEvent)=>{ if(e.key==="Escape"){setOpen(null);setMobile(false);} }; addEventListener("keydown",f); return ()=>removeEventListener("keydown",f); },[]);
  useEffect(()=>{ const f=(e:MouseEvent)=>{ const t=e.target as HTMLElement; if(!t.closest(".site-header")) setOpen(null); };
    document.addEventListener("mousedown",f); return ()=>document.removeEventListener("mousedown",f); },[]);
  useEffect(()=>()=>cancelClose(),[]);
  const isActive=(label:string,href:string|null)=> href?pathname===href:(label==="Insights"?pathname.startsWith("/blog"):pathname.startsWith("/"+label.toLowerCase()));
  return (<header className={`site-header${scrolled?" scrolled":""}`}>
    <div className="header-inner">
      <Link href="/" className="logo-link" aria-label="Wavelette home"><img src="/wavelette-logo.svg" alt="Wavelette" width={190} height={45}/></Link>
      <nav className="main-nav" aria-label="Primary">
        {order.map(([label,href])=> href
          ? <Link key={label} href={href} className={`nav-plain${isActive(label,href)?" active":""}`}>{label}</Link>
          : (<div key={label} className="nav-item" onMouseEnter={()=>openMenu(label)} onMouseLeave={scheduleClose} onFocus={()=>openMenu(label)} onBlur={scheduleClose}>
            <button aria-expanded={open===label} aria-haspopup="true" onClick={()=>{cancelClose(); setOpen(open===label?null:label);}}
              className={`${isActive(label,null)?"active":""}${open===label?" open":""}`}>{label} <span aria-hidden className="caret">▾</span></button>
            {open===label && <div className={`mega mega-${label.toLowerCase()}`} role="menu" onMouseEnter={cancelClose} onMouseLeave={scheduleClose}>
              <div><p className="mega-heading">{label}</p><div className="mega-links">{menus[label].items.map(m=><Link key={m.href} href={m.href} role="menuitem"><strong>{m.label}</strong><span>{m.desc}</span></Link>)}
                <Link className="mega-overview" href={menus[label].overview[1]} role="menuitem">{menus[label].overview[0]}</Link></div></div>
              <div className="mega-feature"><svg className="mega-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg><p className="eyebrow mega-pill">{label==="Services"?"Start here · Sample":label==="Industries"?"The standard":"Featured note"}</p><h3>{menus[label].featureTitle}</h3><p>{menus[label].featureText}</p><Link className="btn btn-mint" href={label==="Services"?"/engagements":label==="Industries"?"/process":"/blog/hipaa-certified-is-not-a-thing"}>{label==="Services"?"See engagements →":label==="Industries"?"How we work →":"Read the note →"}</Link></div>
            </div>}
          </div>))}
      </nav>
      <Link href="/contact" className="btn btn-dark header-cta">Book a call <span aria-hidden>→</span></Link>
      <button className="burger" aria-expanded={mobile} aria-controls="mobile-nav" aria-label={mobile?"Close menu":"Open menu"} onClick={()=>setMobile(!mobile)}>{mobile?"✕":"☰"}</button>
    </div>
    {mobile && <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
      {order.map(([label,href])=> href
        ? <Link key={label} href={href} className="mobile-plain">{label}</Link>
        : <details key={label}><summary>{label}</summary>{menus[label].items.map(m=><Link key={m.href} href={m.href}>{m.label}</Link>)}
            <Link href={menus[label].overview[1]}>{menus[label].overview[0]}</Link></details>)}
      <Link href="/process" className="mobile-plain">Process</Link>
      <Link href="/engagements" className="mobile-plain">Engagements</Link>
      <Link href="/contact" className="btn btn-dark">Book a call →</Link>
    </nav>}
  </header>);
}
