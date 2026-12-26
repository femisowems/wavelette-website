import Link from "next/link";
import {Reveal} from "@/components/ui";
export const metadata={title:"Process"};
const steps=[
  {num:"01",title:"Listen & review",desc:"Read-only assessment of platform, bill, and obligations. Findings ranked by risk and cost, jargon translated.",when:"Week 1–2 · Fixed fee"},
  {num:"02",title:"Agree the plan",desc:"Fixed-scope phases with prices and trade-offs stated in writing before anyone writes code. Roadmap call included.",when:"Roadmap call included"},
  {num:"03",title:"Build in your cloud",desc:"Implementation under your ownership, documented as decisions are made — never reconstructed afterwards.",when:"Phased · Reversible steps"},
  {num:"04",title:"Hand over properly",desc:"Runbooks, training, and evidence packs. Your team operates without us; we are a call away, not a dependency.",when:"Docs & training included"},
];
export default function Page(){return(<div className="process-page">
<section className="events-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Process</span></nav>
<p className="eyebrow events-eyebrow">Process</p>
<h1>A calm way to do <em>hard infrastructure.</em></h1>
<p className="events-lede">Four steps, no black boxes. Every engagement is senior-led, built inside your cloud account, and documented as decisions are made — so the reasoning survives long after the project ends.</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="/engagements" className="btn btn-outline btn-lg">Engagements &amp; sample pricing</Link></div>
</div></section>
<section className="mockup-main"><div className="wrap">
<div className="process-steps">
{steps.map((s,n)=><Reveal key={s.num} delay={n*70}><article className="process-step">
<span className="process-step-num">{s.num}</span><h2>{s.title}</h2><p>{s.desc}</p><span className="process-step-when">{s.when}</span>
</article></Reveal>)}
</div>
<div className="about-two-col mockup-two-col">
<Reveal><div className="about-prose">
<h2>What you own at the end</h2>
<p>Everything: infrastructure code, pipeline code, documentation, runbooks, and the evidence pack — in your accounts and repositories. Wavelette never holds your keys, your data, or your documentation hostage. If we disappeared tomorrow, your team would keep running.</p>
<h2>Access, handled carefully</h2>
<p>Read-only, time-boxed, under NDA on request. Write access only for agreed build phases, in your account, with audit trails on. Least-privilege is not a slide in our deck; it is how we ask to be let in.</p>
<h2>How we say no</h2>
<p>If cloud decisions are not yet blocking deals, audits, or hiring, a review may not be worthwhile — and we will say so on the first call. The same goes for AI pilots the data cannot support yet, and migrations that should wait. A consultancy that cannot say no cannot be trusted when it says yes.</p>
</div></Reveal>
<aside className="about-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<h2>Start at <em>step one.</em></h2>
<p>The Review is deliberately small: read-only, fixed-fee, written findings you keep either way.</p>
<ul className="about-aside-ticks"><li>Findings ranked by risk &amp; cost</li><li>Credited toward a build</li><li>Sample from $1,500*</li></ul>
<Link href="/contact" className="btn btn-mint btn-lg about-aside-btn">Request a review →</Link>
</aside>
</div>
<div className="about-cta-band mockup-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Boring in <em>all the right ways.</em></h2>
<p>Predictable, accountable infrastructure — and a process your reviewers will enjoy reading about.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div>
</div></section>
</div>);}
