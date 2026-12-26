import Link from "next/link"; import BlogIndex from "@/components/BlogIndex";
export const metadata={title:"Blog — Notes from the field"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Insights</nav>
<p className="eyebrow">Blog — Notes from the field</p><h1>Notes for the person who has to <em>defend the decision.</em></h1>
<p className="lede">Three published notes, then one a month: Jan, Feb, and Mar 2027 are scheduled and previewable in this concept.</p></div></section>
<section className="section"><div className="wrap"><BlogIndex/></div></section></>);}
