import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="font-body">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
