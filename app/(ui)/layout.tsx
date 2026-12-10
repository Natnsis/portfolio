import type { Metadata } from "next";
import { Geist_Mono, Spline_Sans_Mono, VT323 } from "next/font/google";
import "./globals.css";

// Spline Sans Mono (a grotesk with monospaced bones) for everything, Geist Mono for code, VT323 (a CRT pixel font) inside the
// terminal drawer.
const sans = Spline_Sans_Mono({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-n-sans" });
const code = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-n-code" });
const term = VT323({ subsets: ["latin"], weight: "400", variable: "--font-term" });

export const metadata: Metadata = {
  title: "Natnael Sisay — Full-Stack Developer",
  description:
    "Full-stack developer who researches before building and ships quality software, solo or with a team.",
};

// Runs before the first paint and sets --page-zoom: the page is designed at 1280px
// wide and scales up past that (a wide screen, or the browser zoomed out) instead of
// leaving empty sides.
const PAINT_SCRIPT = `function z(){document.documentElement.style.setProperty("--page-zoom",Math.max(1,innerWidth/1280))}z();addEventListener("resize",z)`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${code.variable} ${term.variable}`}
    >
      {/* Extensions like ColorZilla add attributes to <body> before React loads. */}
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {/* First in <body>, not <head>: some extensions inject their own scripts at the top
            of <head>, which React would then try to match against this one. */}
        <script dangerouslySetInnerHTML={{ __html: PAINT_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
