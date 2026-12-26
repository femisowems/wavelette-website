import Link from "next/link"; import Pricing from "@/components/Pricing"; import {FaqList,DarkCta} from "@/components/ui"; import {faqs} from "@/lib/data";
export const metadata={title:"Engagements & Pricing"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Engagements</nav>
<p className="eyebrow">Engagements</p><h1>Three ways to begin. <em>Start with the smallest.</em></h1><p><span className="sample-tag">Sample pricing — confirmed in writing before engagement</span></p>
<p className="lede">Fixed-scope first. No retainer required to find out what you need.</p></div></section>
<section className="section"><div className="wrap"><Pricing/></div></section>
<section className="section alt"><div className="wrap"><h2>Fit / not fit</h2><div className="grid2">
<div className="card"><h3>Good fit</h3><ul><li>Sensitive data, real audit pressure</li><li>A named owner and a decision to make</li><li>You want capability left in-house</li></ul></div>
<div className="card"><h3>Not a fit</h3><ul><li>Staff augmentation by the hour</li><li>“Just make it work” with no documentation</li><li>Compliance badges instead of evidence</li></ul></div>
</div><div className="faq-layout" style={{marginTop:44}}><div className="faq-head"><h2>Questions</h2></div><FaqList items={faqs.filter(f=>f.group==="Engagements"||f.group==="Fit")}/></div></div></section><DarkCta/></>);}