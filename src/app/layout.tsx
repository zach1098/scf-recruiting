import type { Metadata } from "next";
import { Bebas_Neue, Oswald, Barlow } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Join Steel City Financial | Build Your Career. Your Way.",
  description:
    "Join the fastest-growing insurance agency. Inbound leads, cutting-edge tech, real mentorship. Steel City Financial is hiring agents nationwide.",
  keywords: [
    "insurance agent jobs",
    "Medicare agent",
    "life insurance agent",
    "work from home insurance",
    "Steel City Financial careers",
  ],
  openGraph: {
    title: "Join Steel City Financial",
    description: "Build your career on your terms. Inbound leads, top commissions, real support.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${oswald.variable} ${barlow.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
