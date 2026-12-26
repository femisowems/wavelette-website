import Link from "next/link"; import {services} from "@/lib/data"; import {Reveal,DarkCta} from "@/components/ui";
export const metadata={title:"Services",description:"Nine cloud disciplines: architecture, DevOps, migrations, SRE, FinOps, monitoring, engineering, data pipelines, AI."};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Services</nav>
<p className="eyebrow">Services</p><h1>Nine disciplines. <em>One accountable team.</em></h1>
<p className="lede">Every engagement starts with diagnosis and ends with handover your team owns.</p></div></section>
<section className="section"><div className="wrap"><div className="grid3">
{services.map((s,i)=><Reveal key={s.slug} delay={(i%3)*80}><Link className="card" href={`/services/${s.slug}`}><div className="num">{String(i+1).padStart(2,"0")}</div><h3>{s.name}</h3><p>{s.short}</p><span className="text-link">Explore →</span></Link></Reveal>)}
</div></div></section><DarkCta/></>);}