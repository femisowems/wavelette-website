import Link from "next/link"; import {workFormats} from "@/lib/data";
import {DarkCta} from "@/components/ui";
export const metadata={title:"Work"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Work</nav>
<p className="eyebrow">Work</p><h1>Work stories, <em>published with permission.</em></h1>
<p className="lede">Anonymised engagement formats. Client names, logos, and metrics appear only with written permission — nothing here is invented.</p></div></section>
<section className="section"><div className="wrap"><div className="grid2">
{workFormats.map(w=><Link key={w.title} href={`/work/${w.slug}`} className="card"><p className="eyebrow">{w.sector}</p><h3>{w.title}</h3><p>{w.detail}</p><p><span className="badge">Deliverables + handover</span></p><span className="text-link">See format →</span></Link>)}
</div><p style={{marginTop:28}}><Link href="/contact" className="btn btn-mint btn-lg">Discuss your format →</Link></p></div></section><DarkCta/></>);}