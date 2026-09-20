import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Bread, CTA, InnerFooter, InnerNav } from "@/components/inner-shell";
import { punjabCities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Web Development, SEO & AI Automation in Punjab",
  description: "Punjab-based web development, SEO, AEO, e-commerce and automation services for businesses in Ludhiana, Amritsar, Jalandhar, Mohali, Chandigarh and across Punjab.",
  keywords: ["web development company Punjab", "SEO company Punjab", "web design Punjab", "digital marketing Punjab", "AI automation Punjab"],
  alternates: { canonical: "/locations/punjab" }
};

export default function PunjabPage() {
  const schema = { "@context":"https://schema.org", "@type":"CollectionPage", name:"Digital services across Punjab", url:"https://roedrop.com/locations/punjab", about:{"@type":"AdministrativeArea",name:"Punjab, India"}, hasPart:Object.entries(punjabCities).map(([slug,city])=>({"@type":"WebPage",name:`Web development and SEO in ${city.name}`,url:`https://roedrop.com/locations/punjab/${slug}`})) };
  return <><InnerNav/><main className="inner-main"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Bread items={[{label:"Locations",href:"/locations"},{label:"India",href:"/locations/india"},{label:"Punjab"}]}/><header className="inner-hero"><span className="section-kicker">PUNJAB · INDIA</span><h1>Digital growth built for<br/><span className="gradient-text">Punjab’s businesses.</span></h1><p>Roedrop Technologies is based in Hoshiarpur and serves businesses across Punjab with web development, web design, SEO, AEO, e-commerce, digital marketing and practical AI automation.</p><Link className="primary-link" href="/#contact">Discuss your Punjab project <ArrowRight size={17}/></Link></header><section className="answer-panel"><span className="section-kicker">LOCAL PARTNER · GLOBAL STANDARD</span><h2>What does Roedrop offer businesses in Punjab?</h2><p>We create fast, search-ready websites and connected lead systems for Punjab businesses that want to look more credible, reach buyers beyond their immediate area and respond to enquiries more efficiently.</p></section><div className="city-grid">{Object.entries(punjabCities).map(([slug,city])=><Link href={`/locations/punjab/${slug}`} className="city-card" key={slug}><MapPin size={21}/><small>PUNJAB SERVICE AREA</small><h2>{city.name}</h2><p>{city.lead}</p><span>Explore {city.name} <ArrowRight size={15}/></span></Link>)}</div></div><CTA/></main><InnerFooter/></>;
}
