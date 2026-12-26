import Link from "next/link";
import {CountUp,DarkCta} from "@/components/ui";
export const metadata={title:"About"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / About</nav>
<p className="eyebrow">About &amp; leadership</p><h1>A firm built on <em>translation.</em></h1>
<p className="lede">Wavelette is a cloud consultancy for health, research, and regulated teams. Senior-led delivery, plain-English documentation, and handover that leaves capability in-house.</p></div></section>
<section className="section"><div className="wrap"><div className="grid2">
<div className="card"><h2>Principles we will be judged by</h2><ul><li>Your cloud, your keys</li><li>Honest credential language</li><li>Fixed scope, fixed fee</li><li>Senior-led delivery</li><li>Observable by default</li><li>Accessible documentation</li></ul></div>
<div className="card"><h2>Leadership</h2><p>Founded by Marissa Fisher, Cloud Architect, with 10+ years building secure, large-scale systems, including cloud work in research and health settings. Leadership is active in developer-community programmes including Google Developer Group and Women Techmakers.</p><p className="hint">Bio wording, photo, and credentials to be confirmed with leadership before publishing.</p></div>
</div><p style={{marginTop:28}}><Link href="/events" className="btn btn-outline">Upcoming shows →</Link>{" "}<Link href="/contact" className="btn btn-mint">Book a call →</Link></p></div></section><section className="section alt"><div className="wrap"><div className="stats">
<div><div className="big"><CountUp to={10} suffix="+"/></div><p>years senior cloud &amp; data engineering</p></div>
<div><div className="big"><CountUp to={9}/></div><p>disciplines, one accountable roof</p></div>
<div><div className="big"><CountUp to={100} suffix="%"/></div><p>in your cloud — code, docs &amp; runbooks handed over</p></div>
<div><div className="big"><CountUp to={0}/></div><p>black boxes</p></div></div></div></section><DarkCta/></>);}