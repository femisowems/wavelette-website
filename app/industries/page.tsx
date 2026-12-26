import Link from "next/link"; import {industries} from "@/lib/data";
import {DarkCta} from "@/components/ui";
export const metadata={title:"Industries"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Industries</nav>
<p className="eyebrow">Industries</p><h1>We start with your obligations, <em>not our service list.</em></h1></div></section>
<section className="section"><div className="wrap"><div className="grid3">
{industries.map(i=><Link key={i.slug} className="card" href={`/industries/${i.slug}`}><h3>{i.name}</h3><p>{i.short}</p><span className="text-link">Explore →</span></Link>)}
</div></div></section><DarkCta/></>);}