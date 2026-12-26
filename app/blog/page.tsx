import Link from "next/link"; import BlogIndex from "@/components/BlogIndex";
export const metadata={title:"Blog"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Insights</nav>
<p className="eyebrow">Blog</p><h1>Notes for the person who has to <em>defend the decision.</em></h1>
<p className="lede">Three published notes, then one a month: Jan, Feb, and Mar 2027 are scheduled and previewable in this concept.</p></div></section>
<section className="section"><div className="wrap"><BlogIndex/></div></section></>);}
