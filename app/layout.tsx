import type { Metadata, Viewport } from "next";
import "./globals.css";
import Logo from "@/components/Logo";
import { SITE, PHONE, PHONE_TEL, EMAIL } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Get your security deposit back | Aravana Law", template: "%s | Aravana Law" },
  description: "New York and New Jersey tenants: an attorney reviews your security deposit claim and sends the demand letter. No fee unless you recover.",
  applicationName: "Aravana Law",
  openGraph: { type: "website", siteName: "Aravana Law", locale: "en_US", url: SITE },
  twitter: { card: "summary" },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&family=Source+Sans+3:wght@400;500;600;700&family=Caveat:wght@500;600&display=swap"
        />
      </head>
      <body>
        <header className="top">
          <div className="top-in">
            <Logo />
            <nav>
              <a href="/#how">How it works</a><a href="/faq">FAQ</a><a href="/resources">Resources</a>
              <a className="call" href={`tel:${PHONE_TEL}`}><span aria-hidden="true">☏</span> {PHONE}</a>
              <a className="login" href="/signin">My portal</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="foot">
          <div className="foot-in">
            <div className="foot-brand">
              <b>Aravana Law</b>
              <span>Security deposit recovery for New York and New Jersey tenants</span>
              <a href={`tel:${PHONE_TEL}`}>{PHONE}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href="https://www.aravanalaw.com" target="_blank" rel="noopener">aravanalaw.com</a>
            </div>
            <div className="foot-links">
              <small>Site</small>
              <a href="/#how">How it works</a>
              <a href="/faq">Questions</a>
              <a href="/resources">Resources</a>
              <a href="/">Start a claim</a>
              <a href="/signin">My portal</a>
            </div>
            <div className="foot-office">
              <small>New York office</small>
              <b>Naljian Law Firm PLLC</b>
              <span>11 Park Place, 3rd Floor<br />New York, NY 10007</span>
            </div>
            <div className="foot-office">
              <small>New Jersey office</small>
              <b>Naljian Law Firm LLC</b>
              <span>174 Route 17 North, Suite 201<br />Rochelle Park, NJ 07662</span>
            </div>
          </div>
          <p className="foot-legal">
            Attorney Advertising. Aravana Law is the trade name of Naljian Law Firm PLLC (New York) and Naljian Law Firm LLC (New Jersey).
            Prior results do not guarantee a similar outcome. Sending a form on this site does not create an attorney-client relationship;
            the firm confirms it can take your matter before you sign anything.
          </p>
          <p className="foot-credit">&copy; {new Date().getFullYear()} Aravana Law &middot; Website by <a href="https://www.dartsol.com/" target="_blank" rel="noopener">DartSol</a></p>
        </footer>
      </body>
    </html>
  );
}
