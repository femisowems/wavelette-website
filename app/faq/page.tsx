import Link from "next/link"; import {faqs} from "@/lib/data"; import {FaqList,DarkCta} from "@/components/ui";
export const metadata={title:"FAQ"};
export default function Page(){const groups=Array.from(new Set(faqs.map(f=>f.group)));
return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / FAQ</nav>
<p className="eyebrow">FAQ</p><h1>Straight answers, <em>before the call.</em></h1></div></section>
<section className="section"><div className="wrap">
{groups.map(g=><div key={g} className="faq-layout" style={{marginBottom:44}}><div className="faq-head"><h2>{g}</h2></div><FaqList items={faqs.filter(f=>f.group===g)}/></div>)}
<p><Link href="/contact" className="btn btn-mint btn-lg">Still curious? Book a call →</Link></p>
</div></section><DarkCta/></>);}