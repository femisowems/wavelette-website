"use client";
import Link from "next/link";
import { useState } from "react";
export default function Footer(){
  const [email,setEmail]=useState(""); const [done,setDone]=useState(false); const [err,setErr]=useState("");
  return (<footer className="site-footer">
    <div className="wrap cta-newsletter-wrap">
      <section className="cta-cream" aria-label="Newsletter and book a call">
        <div className="cta-cream-grid">
          <div className="cta-cream-news">
            <p className="eyebrow">The Wavelette Brief</p>
            <h2>One practical cloud note, <em>once a month.</em></h2>
            <ul className="check-list">
              <li><strong>Cost leaks</strong> — where cloud bills quietly grow, and the fix</li>
              <li><strong>Pipeline patterns</strong> — reproducible data work that survives review</li>
              <li><strong>Compliance notes</strong> — HIPAA-aligned language you can defend</li>
            </ul>
            {done ? <p className="form-ok" role="status"><strong>You’re on the list (mock).</strong> Nothing was sent or stored.</p> :
            <form onSubmit={e=>{e.preventDefault(); if(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){setDone(true);setErr("");} else setErr("Enter a valid work email.");}} noValidate>
              <label htmlFor="nl-email">Email for The Wavelette Brief</label>
              <div className="nl-row">
                <input id="nl-email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/>
                <button className="btn btn-dark" type="submit">Subscribe</button>
              </div>
              {err && <p className="form-err" role="alert">{err}</p>}
            </form>}
            <p className="hint">Mock signup for this concept — nothing is sent or stored. No spam. Unsubscribe in one click.</p>
          </div>
          <article className="sample-issue" aria-label="Sample newsletter issue">
            <div className="sample-issue-head"><span>The Wavelette Brief</span><span>Sample issue</span></div>
            <div className="sample-issue-body">
              <p className="eyebrow">FinOps · 4-minute read</p>
              <h3>Your cloud bill is a <em>product document.</em></h3>
              <p>Every line item is a decision someone made — or nobody made. How to read the bill like a roadmap, find the leaks that compound quietly, and fix them without slowing the team down.</p>
              <div className="tag-row"><span>Cost leaks</span><span>Unit economics</span><span>Once a month</span></div>
              <Link className="text-link" href="/blog/your-cloud-bill-is-a-product-document">Read this sample issue →</Link>
            </div>
          </article>
        </div>
        <div className="cta-cream-book">
          <div>
            <h2>Serious infrastructure, <em>plain English.</em></h2>
            <p>Prefer to talk it through? Tell us the shape of the problem and pick a time — you’ll get an honest read on fit and the next step we’d recommend.</p>
          </div>
          <div className="cta-cream-book-action">
            <Link href="/contact" className="btn btn-dark btn-lg">Book a call →</Link>
            <p className="hint">30 minutes · No pitch deck · Reply within 1 business day</p>
          </div>
        </div>
      </section>
    </div>
    <div className="footer-centred wrap">
      <Link className="footer-logo-link" href="/" aria-label="Wavelette home">
        <img src="/wavelette-logo-mint.svg" alt="" width={230} height={55}/>
      </Link>
      <p className="footer-tagline">Serious infrastructure, <em>plain English.</em></p>
      <nav className="footer-essential centred" aria-label="Footer">
        <Link href="/services">Services</Link><Link href="/industries">Industries</Link>
        <Link href="/work">Work</Link><Link href="/blog">Blog</Link>
        <Link href="/events">Events</Link><Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <p className="footer-contact centred">
        <span><a href="mailto:hello@wavelette.io">hello@wavelette.io</a> <small>(placeholder)</small></span>
        <a href="https://www.linkedin.com/company/wavelette/" target="_blank" rel="noreferrer">LinkedIn</a>
        <span><Link href="/contact#book" aria-label="Calendly booking placeholder — go to the booking section">Calendly</Link> <small>(to confirm)</small></span>
      </p>
    </div>
    <div className="footer-bar wrap">
      <span>© {new Date().getFullYear()} Wavelette · Editorial concept by StarterDev — not the live site</span>
      <span className="footer-legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a className="back-top" href="#top">Back to top ↑</a></span>
    </div>
  </footer>);
}
