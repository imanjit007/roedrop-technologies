import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const googleAnalyticsId = "G-F4YYBGWB5Q";
export const metadata: Metadata = { title: "Roedrop Technologies | Web, SEO & AI Automation", description: "International web development, SEO, AEO, digital marketing and AI automation for ambitious businesses in India, USA, UK, Australia, Canada and Europe.", keywords: ["web development company","SEO agency","AEO services","AI automation agency","Next.js development","digital marketing"], icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"} };
const organizationSchema={"@context":"https://schema.org","@type":"Organization",name:"Roedrop Technologies",description:"Web development, SEO, AEO, digital marketing and AI automation agency.",areaServed:["India","United States","United Kingdom","Australia","Canada","Europe"],serviceType:["Web Development","SEO","AEO","Digital Marketing","AI Automation"]};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en" className={`${inter.variable} ${manrope.variable}`}><head><script async src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}/><script dangerouslySetInnerHTML={{__html:`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${googleAnalyticsId}');`}}/></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema)}}/>{children}</body></html>}
