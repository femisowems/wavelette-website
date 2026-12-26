import Link from "next/link";
import {Reveal} from "@/components/ui";
export const metadata={title:"Privacy"};
export default function Page(){return(<div className="legal-page">
<section className="page-hero"><div className="wrap">
<nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Privacy</span></nav>
<p className="eyebrow">Legal · Placeholder</p>
<h1>Privacy, <em>in plain English.</em></h1>
<p className="lede">How Wavelette will handle your information when this site goes live — written to be read, not to be scrolled past.</p>
</div></section>
<section className="mockup-main legal-main"><div className="wrap">
<Reveal><div className="legal-notice">
<p><strong>Placeholder for this concept.</strong> Final privacy notice to be reviewed and published before launch. Questions in the meantime: <a href="mailto:hello@wavelette.io">hello@wavelette.io</a> (placeholder — to confirm).</p>
</div></Reveal>
<Reveal><div className="about-prose legal-prose">
<h2>What this page is</h2>
<p>A placeholder privacy notice for the Wavelette concept site. Before launch, this page will be replaced with a notice reviewed for the jurisdictions Wavelette serves, naming the data controller, lawful bases, and retention periods in plain English.</p>
<h2>What the live site will collect</h2>
<p>Only what the contact and booking forms ask for: your work email, the shape of your problem, and your chosen call time — used to reply and send the calendar invite. No list, no sequence, no selling data, ever.</p>
<h2>Cookies &amp; analytics</h2>
<p>To be confirmed before launch. If analytics are used, they will be privacy-respecting, disclosed here, and never tied to advertising profiles.</p>
<h2>Your rights</h2>
<p>Access, correction, and deletion requests will be honoured via <a href="mailto:hello@wavelette.io">hello@wavelette.io</a> (placeholder address — to confirm), with a response within one business day.</p>
</div></Reveal>
</div></section>
</div>);}
