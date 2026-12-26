import Link from "next/link"; import {events,pastTalks} from "@/lib/data";
import {DarkCta} from "@/components/ui";
export const metadata={title:"Upcoming Shows & Events"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Events</nav>
<p className="eyebrow">Upcoming shows &amp; events</p><h1>Talks, panels <em>&amp; community sessions.</em></h1>
<p className="lede">Sample listings for the concept — dates and venues to be confirmed before publishing. Nothing here is a confirmed booking.</p></div></section>
<section className="section"><div className="wrap"><p className="eyebrow">Upcoming · Sample listings</p><h2>Where to find us next</h2><div style={{display:"grid",gap:18,marginTop:24}}>
{events.map(e=><article key={e.title} className="card event-row"><div><p className="eyebrow">{e.type} · {e.status}</p><h3>{e.title}</h3><p><strong>{e.date}</strong> · {e.place}</p><p>{e.desc}</p></div><Link href="/contact" className="btn btn-outline">Register interest</Link><span className="hint">Link to confirm</span></article>)}
</div><p className="eyebrow" style={{marginTop:48}}>Past talks · Sample formats</p><h2>Previously on stage</h2>
{pastTalks.map(t=><div key={t.title} className="card"><h3>{t.title}</h3><p>{t.detail}</p></div>)}
<div className="card" style={{marginTop:22}}><h3>Invite Wavelette to speak</h3><p>Cloud architecture for sensitive data, pipeline correctness, FinOps in plain English, and AI with guardrails.</p><Link href="/contact" className="btn btn-mint">Invite to speak →</Link></div>
</div></section><DarkCta/></>);}