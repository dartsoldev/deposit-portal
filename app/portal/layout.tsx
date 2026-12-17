import type { Metadata } from "next";
// The client portal is private: never indexed.
export const metadata: Metadata = { title: "My portal", robots: { index: false, follow: false } };
export default function PortalLayout({ children }: { children: React.ReactNode }) { return children; }
