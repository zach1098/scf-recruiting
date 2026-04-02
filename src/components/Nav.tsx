"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/why-scf", label: "Why SCF" },
  { href: "/become-an-agent", label: "Become an Agent" },
  { href: "/stories", label: "Stories" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex flex-col leading-none">
          <span className="text-2xl font-[family-name:var(--font-bebas)] tracking-widest text-white group-hover:text-[#FF6B00] transition-colors duration-200">
            STEEL CITY FINANCIAL
          </span>
          <span className="text-xs font-[family-name:var(--font-barlow)] tracking-[0.3em] text-[#FF6B00] uppercase">
            Join the Team
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase transition-colors duration-200 relative group ${
                pathname === link.href
                  ? "text-[#FF6B00]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-[#FF6B00] transition-all duration-300 ${
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
          <Link
            href="/apply"
            className="btn-primary bg-[#FF6B00] text-white font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase px-6 py-2.5 rounded-full hover:bg-[#FF8C33] transition-colors duration-200 glow-orange"
          >
            Apply Now
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#0A0A0F]/98 backdrop-blur-xl border-t border-white/10 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-[family-name:var(--font-oswald)] text-lg tracking-widest uppercase py-2 border-b border-white/10 ${
                pathname === link.href ? "text-[#FF6B00]" : "text-white/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/apply"
            className="btn-primary mt-2 bg-[#FF6B00] text-white font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase px-6 py-3 rounded-full text-center"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  );
}
