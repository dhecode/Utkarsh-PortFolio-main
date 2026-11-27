import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utkarsh Srivastava — Founder & AI Engineer",
  description:
    "Founder & AI Engineer building production LLM systems, full-stack platforms, and 30,000+ user mobile products.",
  keywords: [
    "Utkarsh Srivastava",
    "dhecode",
    "Founder",
    "AI Engineer",
    "Full Stack Engineer",
    "Next.js",
    "Python",
    "Swift",
  ],
  authors: [{ name: "Utkarsh Srivastava", url: "https://github.com/dhecode" }],
  openGraph: {
    title: "Utkarsh Srivastava — Founder & AI Engineer",
    description:
      "Shipping AI products from zero to production scale.",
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
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
