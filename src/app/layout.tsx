import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FilmGrain from "@/components/FilmGrain";
import GalaxyBackground from "@/components/GalaxyBackground";
import ScrollHint from "@/components/ScrollHint";
import { ThemeProvider } from "@/context/ThemeContext";

const corbelFallback = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-corbel-fallback",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ebuka-personal-website.vercel.app"),
  title: "Ebuka Eleogu | Electrical & Electronics Engineering Portfolio",
  description:
    "Portfolio of Ebuka Eleogu. Specialized in multilayer PCB design, RF signal intelligence, embedded C++ firmware, and hardware systems prototyping.",
  keywords: [
    "Ebuka Eleogu Portfolio",
    "Hardware Systems",
    "PCB Design Lagos",
    "RF Portfolio",
    "Embedded Systems C++",
    "KiCad Fusion 360 Prototyping",
    "Defense Tech Prototyping Nigeria",
  ],
  authors: [{ name: "Ebuka Eleogu" }],
  openGraph: {
    title: "Ebuka Eleogu | Electrical & Electronics Engineering",
    description:
      "Multilayer PCB design, embedded C++ firmware, 3D CAD prototyping, power grid systems, and applied AI.",
    url: "/",
    siteName: "Ebuka Eleogu",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ebuka Eleogu | Electrical & Electronics Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ebuka Eleogu | Electrical & Electronics Engineering",
    description:
      "Multilayer PCB design, embedded C++ firmware, 3D CAD prototyping, power grid systems, and applied AI.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${corbelFallback.variable} h-full`}>
      <body className="font-sans h-full overflow-hidden antialiased">
        <ThemeProvider>
          <GalaxyBackground />
          <FilmGrain />
          <div className="relative z-10 flex flex-col h-full">
            <Navbar />
            <main className="flex-1 min-h-0 overflow-y-auto scroll-area">
              {children}
            </main>
            <ScrollHint />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
