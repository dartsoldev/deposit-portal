import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Get your security deposit back | Aravana Law",
  description: "New York and New Jersey tenants: an attorney reviews your deposit claim and sends the demand letter. No fee unless you recover.",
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
            <a className="brand" href="/">
              <span className="mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v18" /><path d="M8 21h8" /><path d="M5 7h14" /><path d="M12 3l1.5 4" /><path d="M12 3l-1.5 4" />
                  <path d="M2.5 14 5 7l2.5 7" /><path d="M16.5 14 19 7l2.5 7" /><path d="M2.5 14a2.5 2.5 0 0 0 5 0" /><path d="M16.5 14a2.5 2.5 0 0 0 5 0" />
                </svg>
              </span>
              <span className="wordmark"><b>Aravana Law</b><small>Security deposit recovery · NY &amp; NJ</small></span>
            </a>
            <nav>
              <a href="/#how">How it works</a><a href="/#faq">FAQ</a><a href="/signin">My claim</a>
              <a className="call" href="tel:+13324568567"><span aria-hidden="true">☏</span> (332) 456-8567</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="foot">
          <p><b>Attorney Advertising.</b> Naljian Law Firm PLLC d/b/a Aravana Law, 11 Park Place, 3rd Floor, New York, NY 10007 (New York) · Naljian Law Firm LLC d/b/a Aravana Law, 174 Route 17 North, Suite 201, Rochelle Park, NJ 07662 (New Jersey). Prior results do not guarantee a similar outcome.</p>
          <p>Sending this form does not create an attorney-client relationship. The firm confirms it can take your matter before you sign anything.</p>
        </footer>
      </body>
    </html>
  );
}
