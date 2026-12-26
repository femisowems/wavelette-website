import Link from "next/link";
import {Reveal} from "@/components/ui";
export const metadata={title:"Industries"};
const cards=[
  {slug:"health",num:"01",name:"Health & Clinical Teams",desc:"Patient and operational data handled under HIPAA-aligned controls, on BAA-covered services, with access reviews your compliance lead can sign without a translator.",explore:"Explore Health"},
  {slug:"research",num:"02",name:"Research & Genomics",desc:"Large-scale analysis without the permanent bill. Pipelines that reproduce a result from raw data, on infrastructure that scales down between studies.",explore:"Explore Research"},
  {slug:"regulated",num:"03",name:"Regulated & Enterprise-Bound Teams",desc:"The platform story enterprise security teams demand — built before the deal depends on it, not during the procurement call.",explore:"Explore Regulated"},
];
export default function Page(){return(<div className="industries-overview-page">
<section className="events-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Industries</span></nav>
<p className="eyebrow events-eyebrow">Industries</p>
<h1>We start with your obligations, <em>not our service list.</em></h1>
<p className="events-lede">Tell us the rulebook you live under and we will design backwards from it. Three kinds of teams feel that pressure most — each with its own page, pressures, and evidence standard.</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link></div>
</div></section>
<section className="mockup-main"><div className="wrap">
<div className="industry-card-grid">
{cards.map((c,n)=><Reveal key={c.slug} delay={n*70}><Link href={`/industries/${c.slug}`} className="industry-overview-card">
<span className="industry-other-pill">Industry {c.num}</span>
<strong>{c.name}</strong><span>{c.desc}</span><em>{c.explore} →</em>
</Link></Reveal>)}
</div>
<div className="about-two-col mockup-two-col">
<Reveal><div className="about-prose">
<h2>Not on this list?</h2>
<p>The common thread is data with obligations — patient records, research cohorts, enterprise contracts with security questionnaires attached. If your platform has to satisfy engineers, finance, and reviewers at once, the approach transfers. If it does not, we will say so on the first call; that is what it is for.</p>
<h2>Honest credential language, always</h2>
<p>There is no official HIPAA certification for consultancies — anyone claiming one is selling something. Wavelette designs HIPAA-aligned architectures on BAA-covered services and documents the controls your reviewers need to see. The same honesty applies to every badge, partner tier, and outcome claim on this site.</p>
</div></Reveal>
<aside className="about-aside">
<svg className="about-aside-waves" viewBox="0 0 250 120" aria-hidden="true"><path d="M0,60 C60,20 120,100 250,40"/><path d="M0,90 C70,50 140,120 250,70"/></svg>
<h2>Which rulebook <em>are you under?</em></h2>
<p>Thirty minutes, no pitch deck. You leave with a point of view on fit and next steps — booked or not.</p>
<ul className="about-aside-ticks"><li>Honest read on fit</li><li>Next step we would recommend</li><li>Reply within 1 business day</li></ul>
<Link href="/contact" className="btn btn-mint btn-lg about-aside-btn">Book an introductory call →</Link>
</aside>
</div>
<div className="about-cta-band mockup-cta-band">
<svg className="about-cta-waves" viewBox="0 0 460 160" aria-hidden="true"><path d="M0,80 C120,20 240,140 460,50"/><path d="M0,120 C140,60 280,170 460,90"/></svg>
<div><h2>Design backwards from <em>your obligations.</em></h2>
<p>Start with a read-only review of platform, bill, and rulebook — findings ranked by risk and cost.</p></div>
<Link href="/contact" className="btn btn-mint btn-lg">Book a call →</Link>
</div>
</div></section>
</div>);}
