import type { Metadata } from "next";
import { SiteChrome } from "@/components/SiteChrome";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const title = "Aero & Kova — Catalogue, Aero travel and KovΛ members' club";
const description = "Browse the Aero & Kova catalogue in Kova baubles, preview Aero Japan travel, and discover the KovΛ members' club and Service Vitrine.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Aero & Kova" },
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "Aero & Kova", title, description, url: "/" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><SiteChrome>{children}</SiteChrome></body></html>;
}
