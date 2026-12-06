import type { Metadata } from "next";
import { Inter, Unbounded, VT323 } from "next/font/google";
import "./globals.css";

// Inter for everything, Unbounded (wide and heavy) only for the name,
// VT323 (a CRT pixel font) inside the terminal drawer.
const inter = Inter({ subsets: ["latin"], variable: "--font-dk-sans" });
const display = Unbounded({ subsets: ["latin"], variable: "--font-dk-display" });
const term = VT323({ subsets: ["latin"], weight: "400", variable: "--font-term" });

export const metadata: Metadata = {
  title: "Natnael Sisay — Full-Stack Developer",
  description:
    "Full-stack developer who researches before building and ships quality software, solo or with a team.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${term.variable}`}>
      {/* Extensions like ColorZilla add attributes to <body> before React loads. */}
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
