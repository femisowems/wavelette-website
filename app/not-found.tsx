import Link from "next/link";
export default function NotFound(){return(<section className="section"><div className="wrap">
<p className="eyebrow">404</p><h1>That page is <em>not on the map.</em></h1>
<p className="lede">The link may be old, or the page is still a concept.</p>
<p><Link href="/" className="btn btn-mint btn-lg">Back home →</Link></p></div></section>);}
