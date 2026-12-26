import Link from "next/link";
import {industries} from "@/lib/data";
import {DarkCta,Reveal} from "@/components/ui";
export const metadata={title:"Industries"};
export default function Page(){return(<div className="industries-page">
<section className="events-hero"><div className="wrap">
<nav className="breadcrumbs industry-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Industries</span></nav>
<p className="eyebrow events-eyebrow">Industries</p>
<h1>We start with your obligations, <em>not our service list.</em></h1>
<p className="events-lede">Health, research, and regulated teams share one thing: data that carries obligations. Wavelette builds in your cloud, documents as it goes, and hands over evidence your reviewers can sign.</p>
<div className="about-ctas"><Link href="/contact" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="/process" className="btn btn-outline btn-lg">How we work</Link></div>
</div></section>
<section className="events-main"><div className="wrap">
<p className="eyebrow">Who we serve</p><h2 className="events-h2">Three obligations, one standard</h2>
<div className="industry-list">
{industries.map((i,n)=><Reveal key={i.slug} delay={n*70}><Link href={`/industries/${i.slug}`} className="industry-row">
<span className="industry-num">0{n+1}</span>
<span className="industry-main"><span className="industry-name">{i.name}</span><span className="industry-short">{i.short}</span>
<span className="industry-points">{i.points.slice(0,2).map(pt=><span key={pt}>✓ {pt}</span>)}</span></span>
<span className="industry-go">Explore →</span>
</Link></Reveal>)}
</div>
</div></section>
<DarkCta title="Ready when the reviewers are. Before they ask."/></div>);}
