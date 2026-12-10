import type { Metadata } from "next";
import { Jost, VT323 } from "next/font/google";
import "./globals.css";

// Jost (a geometric sans after Futura) for everything, VT323 (a CRT pixel font) inside the terminal drawer.
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-n-sans" });
const term = VT323({ subsets: ["latin"], weight: "400", variable: "--font-term" });

export const metadata: Metadata = {
  title: "Natnael Sisay",
  description: "Go backends and the web and mobile apps that run on them. Fintech at Pitron Tech Solutions, Addis Ababa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${term.variable}`}>
      {/* Extensions like ColorZilla add attributes to <body> before React loads. */}
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
