"use client";
import { useEffect, useMemo, useRef, useState } from "react";
const needs=["Cloud review / audit","Migration or modernisation","Data pipeline","Cost optimisation","AI / agentic integration","Fractional platform lead"];
const timelines=["This quarter","Next quarter","Just exploring"];
const slotSets=[["9:00 AM","9:30 AM","10:30 AM","1:00 PM","2:30 PM","4:00 PM"],["8:30 AM","10:00 AM","11:30 AM","1:30 PM","3:00 PM","4:30 PM"],["9:30 AM","11:00 AM","12:30 PM","2:00 PM","3:30 PM","5:00 PM"]];
export default function Booking(){
  const [need,setNeed]=useState(""); const [timeline,setTimeline]=useState("");
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [msg,setMsg]=useState("");
  const [err,setErr]=useState(""); const [sent,setSent]=useState(false);
  const [type,setType]=useState("Discovery call"); const [day,setDay]=useState<number|null>(null);
  const [slot,setSlot]=useState(""); const [tz,setTz]=useState("America/New_York"); const [held,setHeld]=useState(false);
  const [detected,setDetected]=useState(""); const [tzOpen,setTzOpen]=useState(false); const [tzQuery,setTzQuery]=useState(""); const [monthOffset,setMonthOffset]=useState(0); const tzRef=useRef<HTMLDivElement>(null);
  const common:[string,string][]=[["America/New_York","Eastern (New York)"],["America/Chicago","Central (Chicago)"],["America/Denver","Mountain (Denver)"],["America/Los_Angeles","Pacific (Los Angeles)"],["America/Toronto","Eastern (Toronto)"],["Europe/London","London"],["Europe/Berlin","Berlin"],["UTC","UTC"]];
  const allZones=useMemo(()=>{ try{ return (Intl as unknown as {supportedValuesOf:(k:string)=>string[]}).supportedValuesOf("timeZone"); }catch{ return common.map(([v])=>v); } },[]);
  const zones:[string,string][]=allZones.map(z=>[z, common.find(([v])=>v===z)?.[1] || z.split("/").slice(1).join(" / ").replace(/_/g," ") || z]);
  const offset=(z:string)=>{ try{ const parts=new Intl.DateTimeFormat("en-US",{timeZone:z,timeZoneName:"shortOffset"}).formatToParts(new Date()); return parts.find(p=>p.type==="timeZoneName")?.value.replace("GMT","UTC")||""; }catch{ return ""; } };
  const tzLabel=(z:string)=>`${zones.find(([v])=>v===z)?.[1]||z.replace(/_/g," ")} · ${offset(z)}`;
  useEffect(()=>{ const d=Intl.DateTimeFormat().resolvedOptions().timeZone; if(d){ setDetected(d); setTz(d); } },[]);
  useEffect(()=>{ const f=(e:MouseEvent)=>{ if(tzRef.current && !tzRef.current.contains(e.target as Node)) setTzOpen(false); };
    const k=(e:KeyboardEvent)=>{ if(e.key==="Escape") setTzOpen(false); };
    document.addEventListener("mousedown",f); document.addEventListener("keydown",k);
    return ()=>{document.removeEventListener("mousedown",f);document.removeEventListener("keydown",k);}; },[]);
  const cal=useMemo(()=>{ const now=new Date(); const first=new Date(now.getFullYear(),now.getMonth()+ (now.getDate()>24?1:0)+monthOffset,1);
    const cells:({label:string;date:Date;avail:boolean;num:number}|null)[]=[];
    for(let i=0;i<first.getDay();i++) cells.push(null);
    const dim=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
    for(let n=1;n<=dim;n++){ const d=new Date(first.getFullYear(),first.getMonth(),n);
      const past=d<new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
      cells.push({num:n,date:d,avail:!past&&d.getDay()!==0&&d.getDay()!==6&&((n*7+(d.getMonth()+1)*3)%9)!==0,
        label:d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}); }
    return {title:first.toLocaleDateString("en-US",{month:"long",year:"numeric"}),cells}; },[monthOffset]);
  const days=cal.cells.filter(Boolean) as {label:string;date:Date;avail:boolean;num:number}[];
  const step=!need?1:!timeline?2:3;
  function submit(e:React.FormEvent){ e.preventDefault();
    if(!need||!timeline){setErr("Pick what you need and a timeline so the call is useful.");return;}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){setErr("Please enter a valid work email, e.g. you@company.com");return;}
    setErr(""); setSent(true);
    document.getElementById("calendly")?.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function ics(){ if(day===null||!slot) return; const d=days[day].date;
    const blob=new Blob([`BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:Wavelette ${type} (mock)\nDESCRIPTION:Concept mock — nothing was booked. ${slot} ${tz}\nDTSTART:${d.toISOString().replace(/[-:]/g,"").split(".")[0]}Z\nEND:VEVENT\nEND:VCALENDAR`],{type:"text/calendar"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="wavelette-call-mock.ics"; a.click(); }
  return (<div className="booking-grid">
    <form className="qualify card" onSubmit={submit} noValidate>
      <p className="eyebrow">Qualify · 2 minutes</p><h2>Start a conversation</h2><p className="hint">Tell us the shape of the problem. You’ll get a reply with an honest read on fit and the next step we’d recommend — no generic sales sequence.</p><p><span className="badge">● Replies within 1 business day</span></p>
      <ol className="steps" aria-label="Progress">{["Problem","Timeline","Contact"].map((s,i)=><li key={s} className={step===i+1?"on":step>i+1?"done":""}>{i+1} {s}</li>)}</ol>
      <fieldset><legend>What do you need?</legend><div className="chips chips-needs">{needs.map(n=><button type="button" key={n} aria-pressed={need===n} className={need===n?"chip on":"chip"} onClick={()=>setNeed(n)}>{n}</button>)}</div></fieldset>
      <fieldset><legend>Timeline</legend><div className="chips chips-timeline">{timelines.map(t=><button type="button" key={t} aria-pressed={timeline===t} className={timeline===t?"chip on":"chip"} onClick={()=>setTimeline(t)}>{t}</button>)}</div></fieldset>
      <div className="field-row">
        <label>Work email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="you@company.com"/></label>
      </div>
      <label>Anything we should know? <span className="hint">(optional)</span><textarea value={msg} onChange={e=>setMsg(e.target.value)} rows={3} placeholder="Audit, migration, bill shock, AI pilot…"/></label>
      {err && <p className="form-err" role="alert">{err}</p>}
      {sent ? <p className="form-ok" role="status">✓ Thanks — that’s enough to reply properly. Concept mockup: nothing was sent. Now pick a time on the calendar →</p>
        : <button className="btn btn-mint btn-lg" type="submit">Request my reply →</button>}
      <p className="reassure">🔒 Read-only access first · NDA on request · No lock-in</p>
      <p className="reassure">Prefer not to use a form? <a href="mailto:hello@wavelette.io">hello@wavelette.io</a> (placeholder) · <a href="https://www.linkedin.com/company/wavelette/" target="_blank" rel="noreferrer">LinkedIn</a></p>
    </form>
    <section className="calendly card" id="calendly" aria-label="Calendly booking mock">
      <p className="eyebrow">Calendly embed — mock</p><h2>Pick a time that suits you</h2>
      <p className="hint">Connect the real Calendly account to go live. Placeholder: calendly.com/wavelette (to confirm) — nothing here books anything.</p>
      <div className="chips chips-type" role="group" aria-label="Meeting type">{["Discovery call","Audit readout"].map(t=><button key={t} aria-pressed={type===t} className={type===t?"chip on":"chip"} onClick={()=>setType(t)}>{t}</button>)}</div>
      <div className="tz-field" ref={tzRef}>
        <span id="tz-label">Timezone</span>
        <button type="button" className="tz-button" aria-haspopup="listbox" aria-expanded={tzOpen} aria-labelledby="tz-label tz-value" onClick={()=>setTzOpen(!tzOpen)}>
          <span id="tz-value">🌐 {tzLabel(tz)}</span><span aria-hidden>{tzOpen?"▴":"▾"}</span>
        </button>
        {tzOpen && <div className="tz-menu-wrap">
          <input className="tz-search" type="search" placeholder="Search city or timezone…" aria-label="Search timezone" value={tzQuery} onChange={e=>setTzQuery(e.target.value)} autoFocus/>
          <ul className="tz-menu" role="listbox" aria-labelledby="tz-label">
          {zones.filter(([v,label])=>(v+" "+label).toLowerCase().includes(tzQuery.toLowerCase())).slice(0,80).map(([v,label])=><li key={v}><button type="button" role="option" aria-selected={tz===v} className={tz===v?"on":""} onClick={()=>{setTz(v);setTzOpen(false);setTzQuery("");}}>{label}<span>{offset(v)}{tz===v?" ✓":""}</span></button></li>)}
          </ul></div>}
        <div className="chips tz-chips" role="group" aria-label="Common timezones">{common.slice(0,4).concat([common[5]]).map(([v,label])=><button type="button" key={v} aria-pressed={tz===v} className={tz===v?"chip on":"chip"} onClick={()=>setTz(v)}>{label.split(" (")[0]}</button>)}</div>
        {detected && <p className="hint">Detected from your browser: {detected.replace(/_/g," ")} — change it if you’ll be elsewhere.</p>}
      </div>
      <div className="cal-head"><span>{cal.title}</span><span className="cal-nav">
        <button type="button" className="cal-nav-btn" aria-label="Previous month" disabled={monthOffset===0} onClick={()=>{setMonthOffset(monthOffset-1);setDay(null);setSlot("");setHeld(false);}}>←</button>
        <button type="button" className="cal-nav-btn" aria-label="Next month" disabled={monthOffset>=2} onClick={()=>{setMonthOffset(monthOffset+1);setDay(null);setSlot("");setHeld(false);}}>→</button>
        </span><span className="hint">Weekdays · sample availability</span></div>
      <div className="cal-grid" role="group" aria-label="Choose a day">
        {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=><span key={d} className="dow">{d}</span>)}
        {cal.cells.map((c,i)=> c===null ? <span key={i}/> :
          <button key={i} disabled={!c.avail} aria-pressed={day===days.indexOf(c)} aria-label={c.label+(c.avail?"":" unavailable")}
            className={day===days.indexOf(c)?"cal-day on":"cal-day"}
            onClick={()=>{setDay(days.indexOf(c));setSlot("");setHeld(false);}}>{c.num}</button>)}
      </div>
      <div className="cal-days-mobile" role="group" aria-label="Choose an available day">
        {days.filter(d=>d.avail).map(d=>{ const i=days.indexOf(d); return (
          <button key={d.label} aria-pressed={day===i} aria-label={d.label}
            className={day===i?"day on":"day"}
            onClick={()=>{setDay(i);setSlot("");setHeld(false);}}>{d.label.split(",")[0]} {d.num}<span>{cal.title.split(" ")[0]}</span></button>); })}
      </div>
      {day!==null && <div className="chips chips-times" aria-label="Times">{slotSets[days[day].num%3].map(t=><button key={t} aria-pressed={slot===t} className={slot===t?"chip on":"chip"} onClick={()=>setSlot(t)}>{t}</button>)}</div>}
      {held ? <div className="form-ok" role="status"><strong>Time held (mock).</strong><br/>{type} · {day!==null?days[day].label:""} · {slot} ({tz})<br/>
        <button className="btn btn-outline" onClick={ics}>Download .ics</button>{" "}
        <button className="btn btn-outline" onClick={()=>navigator.clipboard?.writeText(`Wavelette ${type} — ${day!==null?days[day].label:""} ${slot} ${tz} (mock)`)}>Copy details</button></div>
      : <button className="btn btn-mint btn-lg" disabled={day===null||!slot} onClick={()=>setHeld(true)}>Confirm this time →</button>}
    </section>
  </div>);
}
