import Link from "next/link";
import { services, industries, faqs, posts } from "@/lib/data";
import { Reveal, CountUp, FaqList } from "@/components/ui";
import Pricing from "@/components/Pricing";
import Booking from "@/components/Booking";

const pipeline=[
 ["01","Ingest","Sensitive data lands encrypted, with provenance and a named owner — not in someone’s inbox."],
 ["02","Process","Reproducible pipelines: versioned code, observable runs, results you can re-derive on demand."],
 ["03","Protect","Least-privilege access and audit trails collected as work happens, not reconstructed in a panic."],
 ["04","Scale","Compute that grows for analysis bursts and releases itself when the deadline passes."],
 ["05","Explain","Costs, risks, and decisions written for humans — the document your reviewers actually read."]];
const industryCols=[
 ["Health & clinical teams","health",["Audit & questionnaire readiness","Access models that survive scrutiny","Evidence packs, assembled as you go"]],
 ["Research & genomics","research",["Burst compute, released after deadlines","Reproducible, versioned pipelines","Cost per study, visible before it runs"]],
 ["Regulated & enterprise-bound teams","regulated",["Security-questionnaire hardening","AI pilots behind real data boundaries","Platform leadership without a full-time hire"]]];
const homeServices=[
 ["Architecture & system design","Accounts, networks & data boundaries drawn for the audit you’ll face.","/services/cloud-architecture"],
 ["DevOps, CI/CD & IaC","Deploys without the Friday-night ritual; infrastructure you can reproduce.","/services/devops-cicd-iac"],
 ["Data pipelines","Versioned, scheduled, observable — results you can re-derive.","/services/data-pipelines"],
 ["Reliability engineering","SLOs, error budgets, and incidents that teach instead of repeat.","/services/sre-reliability"],
 ["Cost optimisation","Tagged spend, budgets, and a bill finance can actually read.","/services/finops-cost"],
 ["Software, data & AI","Data boundaries first, then pilots that survive review.","/services/ai-agentic"],
 ["Migration & modernisation","Phased, reversible moves — no big-bang rewrite.","/services/cloud-migrations"],
 ["Security & compliance readiness","Evidence packs and honest credential language, always.","/industries/health"],
 ["Platform leadership & training","Fractional senior leadership, handed over properly.","/engagements"]];
const steps=[
 ["01","Listen & review","Week 1–2 · Fixed fee","Read-only discovery across architecture, cost, reliability, and data. Ranked findings, in writing."],
 ["02","Agree the plan","Roadmap call included","Target design, decision records, and a sequenced roadmap with costed options."],
 ["03","Build in your cloud","Phased · Reversible steps","Senior-led delivery inside your accounts. Weekly demos, evidence as we go."],
 ["04","Hand over properly","Docs & training included","Runbooks, training, and pairing until your team runs it without us."]];

export default function Home(){
  return (<>
    <section className="hero"><div className="wrap">
      <p className="eyebrow">A cloud consultancy for health, research &amp; regulated teams</p>
      <h1>Serious<br/>infrastructure,<br/><em>explained in<br/>plain English.</em></h1>
      <p className="lede">Your platform has to satisfy three audiences at once: the engineers who run it, the finance team who pays for it, and the reviewers who can shut it down. Wavelette builds cloud systems all three can sign.</p>
      <div className="hero-ctas"><Link href="#book" className="btn btn-dark btn-lg">Book an introductory call →</Link><Link href="#industries" className="btn btn-outline btn-lg">See who we help</Link></div>
      <p className="hero-micro">30 minutes · No pitch deck · You leave with a point of view, booked or not</p>
      <div className="proof-pills">{["HIPAA-aligned architecture","BAA-covered services","Documented to defend","Your cloud, your keys"].map(t=><span key={t}>{t}</span>)}</div>
      <div className="pipeline-panel" aria-label="How Wavelette works">
        {pipeline.map(([n,t,d],i)=><Reveal key={n} delay={i*90}><div className="pipe-cell"><span className="pipe-num">{n}</span><h3>{t}</h3><p>{d}</p></div></Reveal>)}
      </div>
      <div className="proof-bar" aria-hidden="true"><div className="marquee">
        {[...Array(2)].flatMap((_,k)=>["Cloud architecture","Data pipelines","DevOps & IaC","Migration","Reliability","Cost control","AI readiness"].map(t=><span key={k+t}>{t} ✦</span>))}
      </div></div>
    </div></section>

    <section className="section"><div className="wrap">
      <Reveal><p className="eyebrow">Why Wavelette exists</p>
      <h2 className="manifesto">Most cloud projects don’t fail on technology. They fail on <em>translation</em> — between engineers, executives, and the people holding the audit checklist.</h2></Reveal>
      <div className="manifesto-cols">
        <p><span className="dropcap">W</span>avelette was built to close that gap: designing, migrating, and operating cloud platforms senior-led, in the client’s own cloud, documented as the work happens.</p>
        <p>No black boxes and no lock-in. Infrastructure as code, least-privilege access, tagged bills, and AI that starts with data boundaries — not demos.</p>
        <p>The result is infrastructure that behaves like a well-run department: predictable, accountable, and boring in all the right ways.</p>
      </div>
      <div className="stats" style={{marginTop:40}}>
        <div><div className="big"><CountUp to={10} suffix="+"/></div><p>years of senior cloud &amp; data engineering</p></div>
        <div><div className="big"><CountUp to={9}/></div><p>disciplines under one accountable roof — architecture to AI integration</p></div>
        <div><div className="big"><CountUp to={100} suffix="%"/></div><p>built in your cloud — code, docs &amp; runbooks handed over</p></div>
        <div><div className="big"><CountUp to={0}/></div><p>black boxes, ever. No lock-in, no hostage architecture</p></div>
      </div>
    </div></section>

    <section className="section alt" id="industries"><div className="wrap">
      <p className="eyebrow">Industries first</p><h2>We start with your obligations, <em>not our service list.</em></h2>
      <p className="lede">Tell us the rulebook you live under and we’ll design backwards from it. Three kinds of teams feel that pressure most.</p>
      <div className="grid3" style={{marginTop:34}}>{industryCols.map(([name,slug,bullets],i)=>
        <Reveal key={slug as string} delay={i*90}><div className="industry-col">
          <div className="outline-num">0{i+1}</div><h3>{name}</h3>
          <ul className="dash-list">{(bullets as string[]).map(b=><li key={b}>{b}</li>)}</ul>
          <Link className="text-link" href={`/industries/${slug}`}>Explore →</Link>
        </div></Reveal>)}
      </div>
    </div></section>

    <section className="section dark"><div className="wrap">
      <p className="pullquote">“Documented to defend” isn’t a slogan. It’s the difference between trusting your platform and <em>being able to prove it.</em></p>
      <p className="eyebrow" style={{marginTop:24}}>The Wavelette standard — every engagement, every handover</p>
    </div></section>

    <section className="section"><div className="wrap">
      <p className="eyebrow">Services</p><h2>Nine disciplines. <em>One accountable team.</em></h2>
      <p className="lede">Each service is described by the problem it removes — because that’s how you’ll judge it.</p>
      <div className="grid3" style={{marginTop:32}}>{homeServices.map(([name,desc,href],i)=>
        <Reveal key={name} delay={(i%3)*80}><Link className="card service-card" href={href}>
          <span className="icon-chip" aria-hidden>{["☁","⌘","⛓","♥","◔","✦","⇄","🛡","◎"][i]}</span>
          <h3>{name}</h3><p>{desc}</p><span className="text-link">Explore →</span></Link></Reveal>)}
      </div>
    </div></section>

    <section className="section alt"><div className="wrap">
      <p className="eyebrow">Process</p><h2>A calm way to do <em>hard infrastructure.</em></h2>
      <div className="timeline home-timeline">
        {steps.map(([n,t,when,d],i)=><Reveal key={n} delay={i*90}><article className="home-step">
          <span className="home-step-dot" aria-hidden></span>
          <span className="process-step-num">{n}</span><h3>{t}</h3><p>{d}</p><span className="process-step-when">{when}</span></article></Reveal>)}
      </div>
    </div></section>

    <section className="section"><div className="wrap">
      <p className="eyebrow">Engagements · sample ranges to confirm</p>
      <h2>Three ways to begin. <em>Start with the smallest.</em></h2>
      <Pricing/>
    </div></section>

    <section className="section alt"><div className="wrap">
      <p className="eyebrow">Insights</p><h2>Notes from <em>the field</em></h2>
      <p className="lede">Short, specific, and written for the person who has to defend the decision in the next meeting.</p>
      <div className="insight-rows">{posts.slice(0,3).map((p,i)=>
        <Link key={p.slug} href={`/blog/${p.slug}`} className="insight-row">
          <span className="insight-num">№{i+1}</span>
          <span className="insight-main"><strong>{p.title}</strong><span>{p.excerpt}</span></span>
          <span className="insight-arrow" aria-hidden>→</span>
        </Link>)}
      </div>
      <p className="leadership-note"><strong>Leadership:</strong> Wavelette is led by cloud architect Marissa Fisher, with specialist partners named up front. The firm, not a personal brand, is the product. Work stories will be published here with client permission and verified outcomes only.</p>
    </div></section>

    <section className="section" id="book"><div className="wrap">
      <p className="eyebrow">Book</p><h2>Tell us the shape of the problem. <em>Then pick a time.</em></h2>
      <p className="lede">Two minutes of context earns a useful reply: an honest read on fit, the next step we’d recommend, and a call already in the diary.</p>
      <div style={{marginTop:32}}><Booking/></div>
      <div style={{marginTop:56}}><FaqList items={faqs.slice(0,3)}/></div>
    </div></section>
  </>);
}
