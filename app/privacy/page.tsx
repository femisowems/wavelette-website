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
<p>A placeholder privacy notice for the Wavelette concept site. Before launch, this page will be replaced with a notice reviewed for the jurisdictions Wavelette serves, naming the data controller, lawful bases, and retention periods in plain English. Nothing on this page is a legal commitment yet — it shows the shape and tone of the real notice.</p>
<h2>What the live site will collect</h2>
<p>Only what the contact and booking forms ask for: your name, work email, company, the shape of your problem, and your chosen call time. If you subscribe to The Wavelette Brief, your email address for that list. Nothing else — no list-buying, no enrichment, no selling data, ever.</p>
<h2>How it will be used</h2>
<p>To reply to you, send the calendar invite, and prepare for the call. Newsletter email is used only to send the Brief. Your information will not be added to a sales sequence, and a conversation that goes nowhere stays nowhere.</p>
<h2>What will be shared, and with whom</h2>
<p>Only the processors needed to run the site and the call — for example hosting, email, and calendar providers — named in the final notice before launch. Client work itself happens inside your cloud accounts, under your access controls, and is governed by our written agreement, not this page.</p>
<h2>Cookies &amp; analytics</h2>
<p>To be confirmed before launch. If analytics are used, they will be privacy-respecting, disclosed here, and never tied to advertising profiles. No advertising trackers, no cross-site profiling.</p>
<h2>How long it will be kept</h2>
<p>Enquiry and booking details only as long as needed to reply, hold the call, and keep a reasonable record of the conversation — exact retention periods to be confirmed in the final notice. Newsletter addresses until you unsubscribe, which will always be one click.</p>
<h2>Security</h2>
<p>Access is least-privilege and time-boxed, the same standard Wavelette builds for clients: read-only by default, NDA on request, and no client data held outside client accounts wherever that can be avoided. Specific safeguards will be described in the final notice.</p>
<h2>Your rights</h2>
<p>Access, correction, and deletion requests will be honoured via <a href="mailto:hello@wavelette.io">hello@wavelette.io</a> (placeholder address — to confirm), with a response within one business day. The final notice will name the rights that apply in your jurisdiction and how to exercise them.</p>
<h2>Contact</h2>
<p>Privacy questions: <a href="mailto:hello@wavelette.io">hello@wavelette.io</a> (placeholder — to confirm). A named contact and postal details, if required, will be added before launch.</p>
</div></Reveal>
</div></section>
</div>);}
