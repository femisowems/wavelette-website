import Link from "next/link";
import { engagements, pricingNote } from "@/lib/data";
import { Reveal, CountUp } from "@/components/ui";
export default function Pricing(){
  return (<div className="pricing-list-wrap">
    <svg className="pricing-dashes" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,90 C220,30 420,150 640,90 S1040,30 1200,90" />
      <path d="M0,210 C220,150 420,270 640,210 S1040,150 1200,210" />
      <path d="M0,330 C220,270 420,390 640,330 S1040,270 1200,330" />
    </svg>
    <div className="pricing-list">
    {engagements.map((e,i)=><Reveal key={e.name} delay={i*90}>
      <article className={`price-row${e.featured?" featured":""}`}>
        <div className="price-row-main">
          <p className="eyebrow">{e.eyebrow}</p>
          <h3>{e.name}</h3>
          <p className="price-desc">{e.desc}</p>
        </div>
        <ul className="check-list price-checks">{e.features.map(f=><li key={f}>{f}</li>)}</ul>
        <div className="price-row-side">
          <div className="price">from $<CountUp to={e.amount}/>{e.suffix}*</div>
          <Link href="/contact" className={`btn ${e.featured?"btn-dark":"btn-outline"}`}>{e.cta}{e.featured?" →":""}</Link>
        </div>
      </article></Reveal>)}
    </div>
    <p className="pricing-note">{pricingNote}</p>
  </div>);
}
