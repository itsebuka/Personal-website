import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FilmGrain from "@/components/FilmGrain";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ebuka Eleogu — Electrical & Electronics Engineering",
    template: "%s | Ebuka Eleogu",
  },
  description:
    "Portfolio of Ebuka Eleogu, an Electrical and Electronics Engineering undergraduate exploring hardware design, embedded systems, robotics, PCB design, AI and power systems.",
  openGraph: {
    title: "Ebuka Eleogu — Engineering, Hardware & Intelligence",
    description: "A technical portfolio spanning hardware, embedded systems, robotics, AI and power systems.",
    type: "website",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.variable} ${space.variable} antialiased`}>
        <ThemeProvider>
          <FilmGrain />
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="site-main flex-1">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
