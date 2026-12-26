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
<p>Placeholder terms for the Wavelette concept site. Before launch, this page will be replaced with terms reviewed for the jurisdictions Wavelette serves, covering use of this site, engagement terms, and liability in plain English. Nothing here is a binding offer yet.</p>
<h2>Using this site</h2>
<p>Content here describes Wavelette&rsquo;s services in general terms and is provided for information only. It is not advice for your specific platform, compliance position, or bill — that is what an engagement is for.</p>
<h2>Services &amp; engagements</h2>
<p>Work begins only under a written agreement naming scope, fixed fees, access, timeline, and ownership. The Review is read-only; build phases proceed only as agreed in writing, in your cloud account, with audit trails on. If scope grows, nothing proceeds until you have agreed the new scope — in writing.</p>
<h2>Sample pricing</h2>
<p>Prices shown on this concept site are samples, labelled as such, to show the shape of an engagement. They are not quotes. Final scope and fees are confirmed in writing before any engagement, and billing is fixed-fee — never percentage-of-savings.</p>
<h2>Intellectual property &amp; ownership</h2>
<p>You own what is built for you: infrastructure code, pipeline code, documentation, runbooks, and evidence packs, in your accounts and repositories. Wavelette retains its general know-how and reusable patterns, never your data or your keys. Site content and branding remain Wavelette&rsquo;s.</p>
<h2>Confidentiality</h2>
<p>What you share in a call or an engagement stays confidential, NDA on request before anything sensitive changes hands. Published outcomes appear only with client permission and verification — anonymised sample formats are labelled as samples, not claims.</p>
<h2>Liability</h2>
<p>Placeholder: liability terms, warranties, and any caps will be set out in the written agreement for each engagement and summarised here before launch. Nothing on this concept page limits liability that cannot lawfully be limited.</p>
<h2>Governing law</h2>
<p>To be confirmed before launch, along with the legal entity behind Wavelette and the jurisdiction whose law governs these terms and any engagement.</p>
<h2>Questions</h2>
<p>Questions about these terms will be answered via <a href="mailto:hello@wavelette.io">hello@wavelette.io</a> (placeholder address — to confirm), with a response within one business day.</p>
</div></Reveal>
</div></section>
</div>);}
