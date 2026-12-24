import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aero & Kova",
  description: "Aero travel and the Kova members' club catalogue.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">Aero &amp; Kova</Link>
          <nav aria-label="Primary">
            <Link href="/">Shop</Link>
            <Link href="/aero">Aero</Link>
            <Link href="/kova">Kova</Link>
            <Link href="/vitrine">Service Vitrine</Link>
            <Link href="/login">Members</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <span>Aero &amp; Kova</span>
          <span>Shop · Aero · Kova · Service Vitrine</span>
        </footer>
      </body>
    </html>
  );
}
