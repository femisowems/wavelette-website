import Link from "next/link";
import {Reveal} from "@/components/ui";
export const metadata={title:"Terms"};
export default function Page(){return(<div className="legal-page">
<section className="page-hero"><div className="wrap">
<nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Terms</span></nav>
<p className="eyebrow">Legal · Placeholder</p>
<h1>Terms, <em>without the theatre.</em></h1>
<p className="lede">The terms that will govern this site and Wavelette engagements when it goes live — written to be read, not to be scrolled past.</p>
</div></section>
<section className="mockup-main legal-main"><div className="wrap">
<Reveal><div className="legal-notice">
<p><strong>Placeholder for this concept.</strong> Final terms to be reviewed and published before launch. Questions in the meantime: <a href="mailto:hello@wavelette.io">hello@wavelette.io</a> (placeholder — to confirm).</p>
</div></Reveal>
<Reveal><div className="about-prose legal-prose">
<h2>What this page is</h2>
<p>Placeholder terms for the Wavelette concept site. Before launch, this page will be replaced with terms reviewed for the jurisdictions Wavelette serves, covering use of this site, engagement terms, and liability in plain English.</p>
<h2>Using this site</h2>
<p>Content here describes Wavelette&rsquo;s services in general terms. Sample pricing, sample formats, and scheduled items are labelled as such and are not offers — final scope and fees are confirmed in writing before any engagement.</p>
<h2>Engagements</h2>
<p>Work begins only under a written agreement naming scope, fixed fees, access, and ownership. You own the code, documentation, and evidence packs produced in your accounts; Wavelette never holds your keys or your data hostage.</p>
<h2>Questions</h2>
<p>Questions about these terms will be answered via <a href="mailto:hello@wavelette.io">hello@wavelette.io</a> (placeholder address — to confirm), with a response within one business day.</p>
</div></Reveal>
</div></section>
</div>);}
