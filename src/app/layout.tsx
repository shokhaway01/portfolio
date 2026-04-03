import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-satoshi",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Karimov Shokhzakhan | Frontend Developer",
    template: "%s | Karimov Shokhzakhan",
  },
  description: "Frontend Developer creating digital products of the future",
  keywords: ["frontend", "developer", "react", "nextjs", "web developer"],
  authors: [{ name: "Karimov Shokhzakhan" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Karimov Shokhzakhan | Frontend Developer",
    description: "Frontend Developer creating digital products of the future",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceMono.variable}`}>
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)]">{children}</body>
    </html>
  );
}
