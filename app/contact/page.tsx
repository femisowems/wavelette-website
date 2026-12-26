import Link from "next/link"; import Booking from "@/components/Booking";
export const metadata={title:"Contact / Book a Call"};
export default function Page(){return(<>
<section className="page-hero"><div className="wrap"><nav className="breadcrumbs"><Link href="/">Home</Link> / Contact</nav>
<p className="eyebrow">Contact / Book</p><h1>Tell us the shape of the problem. <em>Then pick a time.</em></h1>
<p className="lede">Qualify in a minute, then pick a time. Concept mock — the form sends nothing and the calendar books nothing.</p></div></section>
<section className="section booking-anchor" id="book"><div className="wrap"><Booking/>
 <div className="grid3" style={{marginTop:28}}>
  <div className="card"><h3>1 · You qualify</h3><p>Two minutes of context: problem, timeline, work email.</p></div>
  <div className="card"><h3>2 · We reply in 1 business day</h3><p>An honest read on fit and the next step we’d recommend.</p></div>
  <div className="card"><h3>3 · The call decides</h3><p>30 minutes, no pitch deck. You leave with a point of view, booked or not.</p></div>
 </div></div></section></>);}
