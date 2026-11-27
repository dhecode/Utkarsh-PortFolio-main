import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utkarsh · AI Engineer & Founder",
  description: "AI Engineer & Entrepreneur | Building Intelligent Systems & Scalable Products. Full-stack, iOS, LLMs, and more.",
  keywords: ["AI Engineer", "Founder", "Full Stack Developer", "LLMs", "React", "Next.js", "iOS Developer", "Utkarsh"],
  authors: [{ name: "Utkarsh", url: "https://github.com/dhecode" }],
  openGraph: {
    title: "Utkarsh · AI Engineer & Founder",
    description: "Building intelligent systems and scalable products.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
