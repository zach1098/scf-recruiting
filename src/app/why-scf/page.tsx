"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const features = [
  {
    icon: "🎯",
    title: "Inbound Lead Program",
    subtitle: "No Cold Calling. Ever.",
    desc: "Forget dialing strangers at dinner time. SCF's proprietary lead system delivers warm, inbound prospects directly to you. Our marketing engine generates thousands of leads monthly — you focus on closing, not prospecting. This is the #1 reason agents join us and never look back.",
    highlight: "Agents report 3x more conversations in their first 30 days.",
    stat: "3x",
    statLabel: "More Conversations",
  },
  {
    icon: "⚡",
    title: "Cutting-Edge Technology",
    subtitle: "The Vault CRM + AI Tools",
    desc: "The Vault is our proprietary CRM built specifically for insurance agents. Track leads, manage policies, schedule follow-ups, and leverage AI-powered conversation insights — all in one place. We built the tech you needed but couldn't find anywhere else.",
    highlight: "Real-time pipeline visibility. AI-suggested next actions. Built for speed.",
    stat: "1",
    statLabel: "Platform for Everything",
  },
  {
    icon: "🎓",
    title: "Training & Mentorship",
    subtitle: "From Day One, Not Someday",
    desc: "You get a real mentor — an active SCF agent who's already doing what you want to do. Weekly group calls, a private training library, and one-on-one coaching sessions are part of the deal. We don't hand you a PDF and wish you luck.",
    highlight: "Your first week on the phone, you get a sale. That's the SCF standard.",
    stat: "Week 1",
    statLabel: "First Sale",
  },
  {
    icon: "🌎",
    title: "Remote Flexibility",
    subtitle: "Work From Anywhere",
    desc: "Your couch, a coffee shop, your parents' spare room, or Bali. It doesn't matter. SCF is 100% remote. Set your own hours. Build your own schedule. The only thing we care about is your results — and we give you everything you need to deliver them.",
    highlight: "No commute. No dress code. No office politics. Just freedom.",
    stat: "100%",
    statLabel: "Remote Workforce",
  },
  {
    icon: "📋",
    title: "Multiple Product Lines",
    subtitle: "Medicare + Life Insurance",
    desc: "Diversify your income. SCF agents can sell Medicare Advantage, Medicare Supplement, Final Expense life insurance, and term life products. More product lines means more opportunities to serve clients and more ways to earn. Don't put all your eggs in one basket.",
    highlight: "Multi-line agents average 40% higher annual income.",
    stat: "40%",
    statLabel: "Higher Income (Multi-Line)",
  },
  {
    icon: "❤️",
    title: "Agent-First Culture",
    subtitle: "You're Not a Number Here",
    desc: "At SCF, agents aren't headcount — they're the business. Leadership is accessible. Your feedback shapes our tools and processes. We celebrate wins publicly and handle challenges privately. We want you to succeed because your success is our success.",
    highlight: "98% of SCF agents say they'd recommend us to a friend.",
    stat: "98%",
    statLabel: "Would Recommend SCF",
  },
  {
    icon: "🗺️",
    title: "National Recruiting",
    subtitle: "Licensed in All 50 States",
    desc: "Whether you're in Alaska or Florida, New York or New Mexico, you can build your career with SCF. We're appointed with top carriers in every state and handle all your contracting so you can focus on what matters: helping clients.",
    highlight: "We handle carrier appointments — you just need your license.",
    stat: "50",
    statLabel: "States Ready to Go",
  },
  {
    icon: "💰",
    title: "Competitive Commissions",
    subtitle: "With a Real Growth Path",
    desc: "We offer among the best commission rates in the industry — for both new and experienced agents. And as you grow, so does your earning potential. Build a team, earn overrides, advance to leadership. The trajectory here is real, and we've got agents who've gone from zero to six figures to prove it.",
    highlight: "Top agents earn $150K-$250K+ annually.",
    stat: "$250K+",
    statLabel: "Top Agent Earnings",
  },
];

export default function WhySCF() {
  const { ref: heroRef, inView: heroInView } = useInView(0.1);
  const { ref: gridRef, inView: gridInView } = useInView(0.05);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface-container to-background">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-secondary/[0.08] blur-[100px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-secondary-container/10 blur-[80px]" />
        </div>
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#0d253e 1px, transparent 1px), linear-gradient(90deg, #0d253e 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div
          ref={heroRef}
          className={`relative max-w-5xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <span className="text-secondary font-body text-sm font-semibold tracking-widest uppercase">
            The SCF Difference
          </span>
          <h1 className="font-headline text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-primary mt-2 leading-[0.95]">
            Why Agents Choose
            <span className="block text-secondary">Steel City</span>
          </h1>
          <p className="text-on-surface/60 text-lg sm:text-xl max-w-2xl mx-auto mt-6 font-body leading-relaxed">
            Eight reasons the top-performing agents in the country are building their careers with us — not the other guys.
          </p>
        </div>
      </section>

      <div className="section-divider" />

      {/* Feature Cards */}
      <section className="py-16 bg-background">
        <div ref={gridRef} className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`bg-white hover-card rounded-3xl border border-primary/5 overflow-hidden shadow-[0_4px_24px_rgba(13,37,62,0.06)] transition-all duration-700 ${
                gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_200px] gap-0">
                <div className="p-8 sm:p-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 bg-surface-container border border-secondary/10">
                      {feature.icon}
                    </div>
                    <div>
                      <h2 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                        {feature.title}
                      </h2>
                      <p className="text-on-surface/70 font-body font-medium text-sm uppercase tracking-wide">
                        {feature.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-on-surface/70 font-body leading-relaxed mb-4">
                    {feature.desc}
                  </p>
                  <div className="inline-flex items-center gap-2 text-sm font-body font-medium tracking-wide px-4 py-2 rounded-lg bg-surface-container text-secondary">
                    <span>★</span> {feature.highlight}
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-surface-container to-surface-container-high border-t lg:border-t-0 lg:border-l border-primary/5">
                  <div className="font-headline text-5xl sm:text-6xl font-extrabold tracking-tight text-secondary">
                    {feature.stat}
                  </div>
                  <div className="text-on-surface/50 text-xs font-body font-medium tracking-wide uppercase text-center mt-1">
                    {feature.statLabel}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary-container relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[120px]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-headline text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
            Convinced Yet?
          </h2>
          <p className="text-white/60 text-lg font-body mb-10 leading-relaxed">
            The hardest part is deciding. Everything after that — we&apos;ve got you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/apply"
              className="gradient-button bg-white text-primary font-headline text-xl font-bold tracking-tight px-12 py-5 rounded-full hover:bg-surface-container shadow-[0_12px_40px_rgba(13,37,62,0.12)]"
            >
              Apply Now
            </Link>
            <Link
              href="/become-an-agent"
              className="text-white/60 hover:text-white text-sm font-body font-medium tracking-wide transition-colors duration-200"
            >
              Need your license first? &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
