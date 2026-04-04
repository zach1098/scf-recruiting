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
          ? "glass-nav bg-white/85 border-b border-primary/10 py-3 shadow-[0_4px_24px_rgba(13,37,62,0.08)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex flex-col leading-none">
          <span className="text-2xl font-headline font-bold tracking-tight text-primary group-hover:text-secondary transition-colors duration-200">
            Steel City Financial
          </span>
          <span className="text-xs font-body tracking-[0.2em] text-secondary uppercase font-medium">
            Join the Team
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link font-body text-sm font-medium tracking-wide transition-colors duration-200 ${
                pathname === link.href
                  ? "text-secondary nav-link-active"
                  : "text-on-surface/70 hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/apply"
            className="btn-shine bg-secondary text-white font-body text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-primary transition-colors duration-200 shadow-[0_4px_20px_rgba(0,95,175,0.3)]"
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
            className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${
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
        <div className="glass-nav bg-white/95 border-t border-primary/10 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-body text-lg font-medium py-2 border-b border-primary/10 ${
                pathname === link.href ? "text-secondary" : "text-on-surface/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/apply"
            className="btn-shine mt-2 bg-secondary text-white font-body text-sm font-semibold px-6 py-3 rounded-full text-center"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  );
}
