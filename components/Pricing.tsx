import Link from "next/link";
import { engagements, pricingNote } from "@/lib/data";
import { Reveal, CountUp } from "@/components/ui";
export default function Pricing(){
  return (<>
    <div className="grid3 pricing-grid">{engagements.map((e,i)=><Reveal key={e.name} delay={i*90}>
      <div className={`card price-card${e.featured?" featured":""}`}>
        <p className="eyebrow">{e.eyebrow}</p>
        <h3>{e.name}</h3>
        <p className="price-desc">{e.desc}</p>
        <ul className="check-list">{e.features.map(f=><li key={f}>{f}</li>)}</ul>
        <div className="price">from $<CountUp to={e.amount}/>{e.suffix}*</div>
        <Link href="/contact" className={`btn ${e.featured?"btn-mint":"btn-outline"}`}>{e.cta}{e.featured?" →":""}</Link>
      </div></Reveal>)}
    </div>
    <p className="pricing-note">{pricingNote}</p>
  </>);
}
