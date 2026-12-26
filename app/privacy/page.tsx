import Link from "next/link";
export const metadata={title:"Privacy"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Privacy</nav>
<p className="eyebrow">Legal · Placeholder</p><h1>Privacy, <em>in plain English.</em></h1><p className="lede">Placeholder for the concept. Final privacy text to be supplied and reviewed before any live launch.</p></div></section>
<section className="section"><div className="wrap"><div className="card"><p>This concept site collects nothing: forms and booking are mocks, no analytics are installed, and the site is marked noindex. A production launch must replace this page with reviewed legal text covering data collected, retention, subprocessors, and contact details.</p></div></div></section></>);}
