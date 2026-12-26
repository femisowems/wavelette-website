import type { Metadata, Viewport } from "next";
import { Newsreader, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { StickyCta } from "@/components/ui";
import "./globals.css";
const serif = Newsreader({ subsets:["latin"], variable:"--font-serif", display:"swap", style:["normal","italic"] });
const mono = IBM_Plex_Mono({ subsets:["latin"], weight:["500","600"], variable:"--font-mono", display:"swap" });
const sans = Public_Sans({ subsets:["latin"], variable:"--font-sans", display:"swap" });
export const viewport: Viewport = { width:"device-width", initialScale:1, viewportFit:"cover", themeColor:"#f7f2e9", colorScheme:"light" };
export const metadata: Metadata = {
  title: { default:"Wavelette — Cloud consultancy for health, research & regulated teams", template:"%s · Wavelette" },
  description:"Serious infrastructure, plain English. Cloud architecture, data pipelines, FinOps, reliability and AI integrations — documented to defend. Concept by StarterDev.",
  robots:{ index:false, follow:false },
  openGraph:{ title:"Wavelette — Serious infrastructure, plain English.", description:"Cloud consultancy concept by StarterDev — not the live site.", type:"website", images:["/wavelette-logo.svg"] },
  twitter:{ card:"summary_large_image", title:"Wavelette", description:"Serious infrastructure, plain English. Concept by StarterDev." },
  icons:{ icon:"/favicon.svg", apple:"/favicon.svg" },
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return (<html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}><body id="top">
    <a className="skip" href="#main">Skip to content</a>
    <Header/><main id="main">{children}</main><Footer/><StickyCta/>
  </body></html>);
}
