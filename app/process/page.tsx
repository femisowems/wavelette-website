import Link from "next/link";
import {DarkCta} from "@/components/ui";
export const metadata={title:"Process"};
const steps=[["Diagnose","Read-only discovery across architecture, cost, reliability, and data. Ranked findings with effort and risk — no open-ended audit."],["Plan","Target design, decision records, and a sequenced roadmap with costed options your leadership can approve."],["Build","Senior-led delivery inside your cloud accounts. Weekly demos, changes through your approvals, evidence as we go."],["Hand over","Runbooks, training, and pairing until your team runs it without us. Ownership is the deliverable."]];
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Process</nav>
<p className="eyebrow">Process</p><h1>A calm way to do <em>hard infrastructure.</em></h1>
<p className="lede">A short, honest sequence — each stage useful even if you stop there.</p></div></section>
<section className="section"><div className="wrap"><div className="timeline">
{steps.map(([t,d],i)=><div key={t} className="card"><div className="num">{i+1}</div><h3>{t}</h3><p>{d}</p></div>)}
</div><p style={{marginTop:28}}><Link href="/contact" className="btn btn-mint btn-lg">Start with a diagnostic →</Link></p></div></section><DarkCta/></>);}