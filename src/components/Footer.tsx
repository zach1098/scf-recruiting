import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050508] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="text-3xl font-[family-name:var(--font-bebas)] tracking-widest text-white">
                STEEL CITY FINANCIAL
              </h3>
              <p className="text-xs font-[family-name:var(--font-barlow)] tracking-[0.3em] text-[#FF6B00] uppercase mt-1">
                Join the Team
              </p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed font-[family-name:var(--font-barlow)]">
              Building careers, changing lives. The fastest-growing insurance agency with agents coast to coast.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white mb-4 text-sm">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/why-scf", label: "Why SCF" },
                { href: "/become-an-agent", label: "Become an Agent" },
                { href: "/stories", label: "Agent Stories" },
                { href: "/apply", label: "Apply Now" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#FF6B00] text-sm font-[family-name:var(--font-barlow)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
            <h4 className="font-[family-name:var(--font-bebas)] tracking-widest text-2xl text-white">
              READY TO START?
            </h4>
            <p className="text-white/60 text-sm font-[family-name:var(--font-barlow)] leading-relaxed">
              Join hundreds of agents building their dream careers with SCF. Apply today — it only takes a few minutes.
            </p>
            <Link
              href="/apply"
              className="btn-primary inline-block text-center bg-[#FF6B00] text-white font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase px-6 py-3 rounded-full hover:bg-[#FF8C33] transition-colors duration-200"
            >
              Apply Now →
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs font-[family-name:var(--font-barlow)] text-center sm:text-left">
            Steel City Financial is a licensed insurance agency.
          </p>
          <p className="text-white/40 text-xs font-[family-name:var(--font-barlow)]">
            © 2026 Steel City Financial. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
