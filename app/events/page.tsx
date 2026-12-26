import Link from "next/link";
import {events,pastTalks} from "@/lib/data";
import {DarkCta,Reveal} from "@/components/ui";
export const metadata={title:"Upcoming Shows & Events"};
export default function Page(){return(<div className="events-page">
<section className="events-hero"><div className="wrap">
<nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Events</span></nav>
<p className="eyebrow events-eyebrow">Upcoming shows &amp; events</p>
<h1>Talks, panels <em>&amp; community sessions.</em></h1>
<p className="events-lede">Sample listings for the concept — dates and venues to be confirmed before publishing. Nothing here is a confirmed booking.</p>
<div className="about-ctas"><Link href="#upcoming" className="btn btn-dark btn-lg">See upcoming ↓</Link><Link href="#invite" className="btn btn-outline btn-lg">Invite Wavelette to speak</Link></div>
</div></section>
<section className="events-main" id="upcoming"><div className="wrap">
<p className="eyebrow">Upcoming · Sample listings</p><h2 className="events-h2">Where to find us next</h2>
<div className="events-list">
{events.map((e,i)=>{const [day,mon,year]=e.date.split(" ");return(
<Reveal key={e.title} delay={i*70}><article className="event-card">
<div className="event-date" aria-label={e.date}><span className="event-day">{day}</span><span className="event-mon">{mon}</span><span className="event-year">{year}</span></div>
<div className="event-body">
<p className="event-meta"><span>{e.type}</span><span className="event-sample">{e.status}</span></p>
<h3>{e.title}</h3>
<p className="event-place">{e.place}</p>
<p className="event-desc">{e.desc}</p>
</div>
<div className="event-cta"><Link href="/contact" className="btn btn-outline">Register interest</Link><span className="hint">Link to confirm</span></div>
</article></Reveal>);})}
</div>
<p className="eyebrow events-past-eyebrow">Past talks · Sample formats</p>
<h2 className="events-h2">Previously on stage</h2>
<div className="past-list">
{pastTalks.map(t=><Reveal key={t.title}><div className="past-row"><h3>{t.title}</h3><p>{t.detail}</p></div></Reveal>)}
</div>
<Reveal><div className="invite-band" id="invite">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><p className="eyebrow invite-eyebrow">Speaking</p>
<h2>Invite Wavelette <em>to speak.</em></h2>
<p>Cloud architecture for sensitive data, pipeline correctness, FinOps in plain English, and AI with guardrails.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Invite to speak →</Link>
</div></Reveal>
</div></section>
<DarkCta/></div>);}
