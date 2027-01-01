import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { IntroLoader } from "@/components/intro-loader";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { siteData } from "@/lib/site-data";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { ScrollToTop } from "@/components/scroll-to-top";

const displayFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap"
});
const sansFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: { default: `${siteData.name} | ${siteData.tagline}`, template: `%s | ${siteData.name}` },
  description: siteData.description,
  openGraph: {
    title: `${siteData.name} | ${siteData.tagline}`,
    description: siteData.description,
    type: "website"
  }
};
export const viewport: Viewport = { themeColor: "#f5f0e8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`} data-scroll-behavior="smooth">
      <body>
        <ScrollToTop />
     
        <IntroLoader />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}