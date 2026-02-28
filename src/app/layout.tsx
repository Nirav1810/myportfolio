import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ClientShell from "../components/ClientShell";

// ── Fonts (loaded locally for zero layout shift) ─────────
const satoshi = localFont({
  src: [
    {
      path: "../fonts/Satoshi-Variable.woff2",
      style: "normal",
    },
  ],
  variable: "--font-heading",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const generalSans = localFont({
  src: [
    {
      path: "../fonts/GeneralSans-Variable.woff2",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "../fonts/JetBrainsMono-Variable.woff2",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
  fallback: ["monospace"],
});

export const metadata: Metadata = {
  title: "Nirav Surati — Full-Stack Developer & Blockchain Engineer",
  description:
    "Building full-stack applications and blockchain solutions. Clean code. Trustless systems. Seamless experiences.",
  keywords: [
    "Nirav Surati",
    "Full-Stack Developer",
    "Blockchain",
    "React",
    "Next.js",
    "Solidity",
    "Portfolio",
  ],
  authors: [{ name: "Nirav Surati" }],
  openGraph: {
    title: "Nirav Surati — Full-Stack Developer",
    description:
      "Full-stack applications and blockchain solutions. Clean code. Seamless experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${generalSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
