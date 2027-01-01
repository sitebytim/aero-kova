import HotLinksCatalog from "@/components/HotLinksCatalog";
import "./hot-links.css";

export const metadata = {
  title: "Hot Links — Kova Members Only",
  description: "Secret members-only catalogue down the Retro rabbit hole. Kova members only, 20+.",
  robots: { index: false, follow: false },
};

export default function HotLinksPage() {
  return <HotLinksCatalog />;
}
