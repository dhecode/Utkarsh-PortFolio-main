import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utkarsh Srivastava — Founder & AI Engineer",
  description:
    "AI Engineer & Founder building intelligent multi-agent systems, production full-stack platforms, and native mobile products at scale.",
  keywords: [
    "Utkarsh Srivastava",
    "dhecode",
    "AI Engineer",
    "Founder",
    "Multi-Agent Systems",
    "Full Stack Engineer",
    "Next.js",
    "Python",
    "Swift",
  ],
  authors: [{ name: "Utkarsh Srivastava", url: "https://github.com/dhecode" }],
  openGraph: {
    title: "Utkarsh Srivastava — Founder & AI Engineer",
    description:
      "AI Engineer & Founder building intelligent systems and scalable products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
