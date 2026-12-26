import Link from "next/link";
import {Reveal} from "@/components/ui";
export const metadata={title:"About"};
const principles=[
"Your cloud, your keys — code, docs, and evidence handed over, always",
"Honest credential language — HIPAA-aligned, never “HIPAA certified”",
"Fixed scope, fixed fee — trade-offs in writing before code",
"Senior-led delivery — the person who scopes it builds it",
"Observable by default — failures found in dashboards, not meetings",
"Accessible documentation — written for the reviewer who actually reads it"];
const stats:[string,string][]=[["10+","years of senior cloud & data engineering"],["9","disciplines under one accountable roof — architecture to AI integration"],["100%","built in your cloud — code, docs & runbooks handed over"],["0","black boxes, ever. No lock-in, no hostage architecture"]];
export default function Page(){return(<div className="about-page">
<section className="about-hero"><div className="wrap">
<nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">About</span></nav>
<p className="eyebrow about-eyebrow">About &amp; leadership</p>
<h1>A firm built on <em>translation.</em></h1>
<p className="about-lede">Most cloud projects do not fail on technology. They fail on translation — between engineers, executives, and the people holding the audit checklist. Wavelette was built to close that gap for organisations whose data carries obligations.</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="/process" className="btn btn-outline btn-lg">How we work</Link></div>
</div></section>
<section className="about-main"><div className="wrap about-two-col">
<Reveal><div className="about-prose">
<h2>The firm is the product</h2>
<p>Wavelette designs, migrates, and operates cloud platforms for health, research, and regulated teams. Every engagement is senior-led, built inside the client’s own cloud account, and documented as decisions are made — infrastructure that behaves like a well-run department: predictable, accountable, and boring in all the right ways.</p>
<p>Specialist partners are named up front when a project needs them. Community and speaking work sits alongside client delivery — the firm, not a personal brand, is what clients are buying.</p>
<h2>Principles we will be judged by</h2>
<ul className="about-ticks">{principles.map(p=><li key={p}>{p}</li>)}</ul>
<h2>Leadership</h2>
<p>Wavelette is led by cloud architect <strong>Marissa Fisher</strong>, with specialist partners brought in only where a project needs them — and named up front. Full biography, credentials, and speaking history will be published here in wording Marissa can stand behind; this concept deliberately avoids inventing them. Follow the firm on <a href="https://www.linkedin.com/company/wavelette/" target="_blank" rel="noreferrer">LinkedIn</a>.</p>
</div></Reveal>
<aside className="about-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<h2>Meet the firm <em>properly.</em></h2>
<p>Thirty minutes with the people who would actually do the work. Ask about access, ownership, evidence, and price.</p>
<ul className="about-aside-ticks"><li>Senior-led, always</li><li>References where clients agree</li><li>Reply within 1 business day</li></ul>
<Link href="/contact" className="btn btn-mint btn-lg about-aside-btn">Book an introductory call →</Link>
</aside>
</div></section>
<section className="about-stats-section"><div className="wrap"><Reveal><div className="about-stats">
{stats.map(([n,l])=><div key={l}><div className="about-stat-num">{n}</div><p>{l}</p></div>)}
</div></Reveal></div></section>
<section className="about-cta-section"><div className="wrap"><div className="about-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Serious infrastructure, <em>plain English.</em></h2>
<p>Tell us the shape of the problem and pick a time that suits your timezone.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div></div></section>
</div>);}
