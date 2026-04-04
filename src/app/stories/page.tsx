"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const agents = [
  {
    name: "Marcus T.",
    location: "Atlanta, GA",
    joined: "2023",
    type: "Career Changer",
    prev: "Former teacher",
    stat: "$12,400/mo",
    statLabel: "by month 6",
    quote:
      "I was a high school math teacher for 11 years. I loved my students but hated the ceiling. A friend told me about SCF and I thought it sounded too good to be true. The inbound lead program is real. I am not cold calling strangers. Clients are calling ME. My first week on the phone, I got a sale. That's not a brag — it's just the truth.",
    highlights: ["Inbound Leads Game-Changer", "First sale in his first week", "Now a team lead"],
  },
  {
    name: "Priya S.",
    location: "Remote (Austin, TX)",
    joined: "2022",
    type: "Corporate Escapee",
    prev: "Former project manager",
    stat: "$180K",
    statLabel: "last year",
    quote:
      "I had a corporate job with good pay and terrible everything else. Constant meetings, no flexibility, a manager who micromanaged my bathroom breaks. I found SCF, took a leap, and haven't looked back. I work from home, I set my schedule, my kids see me at 3pm every day when they get off the bus. The money is better and my life is better. Both at the same time.",
    highlights: ["Work-life balance achieved", "6-figure second year", "Mentored 4 new agents"],
  },
  {
    name: "Derek W.",
    location: "Houston, TX",
    joined: "2024",
    type: "Brand New Agent",
    prev: "No prior experience",
    stat: "$6,200/mo",
    statLabel: "in 90 days",
    quote:
      "I had literally zero insurance experience. I didn't even know what Medicare Advantage was when I started. My mentor Carlos walked my first three calls with me. He didn't just tell me what to say — he showed me the thinking behind it. The training here is not a PDF. It's real people who want you to succeed. I crossed $6K a month before my 90-day mark.",
    highlights: ["Zero experience → agent in 6 weeks", "Mentor support was real", "$6K/mo within 90 days"],
  },
  {
    name: "Sandra K.",
    location: "Orlando, FL",
    joined: "2022",
    type: "Industry Veteran",
    prev: "10 years at another agency",
    stat: "3x",
    statLabel: "income from old agency",
    quote:
      "I spent a decade at another agency. Good people, terrible leads — I was generating my own business through referrals and cold knocking. I was exhausted. SCF's inbound program felt like a fantasy when I heard about it. It's not. I tripled my income in 18 months because I stopped wasting 60% of my week finding people to talk to and started just talking to people.",
    highlights: ["10 years experience", "Tripled income in 18 months", "Eliminated cold prospecting"],
  },
  {
    name: "James P.",
    location: "Charlotte, NC",
    joined: "2023",
    type: "Military Veteran",
    prev: "Army — 8 years",
    stat: "$95K",
    statLabel: "first full year",
    quote:
      "Military gave me discipline. SCF gave me a mission. I was used to structure, goals, and accountability — and that's exactly how SCF runs. Clear expectations, real support, no BS. I didn't know anything about insurance when I transitioned out. I studied hard, got licensed in three weeks, and hit my first $10K month by month four. The veteran community here is tight too.",
    highlights: ["Military discipline fit the culture", "$10K month by month 4", "Supports vet network"],
  },
  {
    name: "Aisha M.",
    location: "Detroit, MI",
    joined: "2024",
    type: "Single Parent",
    prev: "Medical billing",
    stat: "Flexible",
    statLabel: "schedule = everything",
    quote:
      "As a single mom, flexibility isn't a perk — it's a requirement. I needed something where I could work around my daughter's school schedule and still build a real income. SCF was the only place where both were possible. I work mornings and evenings when she's at school or asleep. I'm building something that's actually mine, and I'm there for her.",
    highlights: ["Single parent flexibility", "Full-time income, custom hours", "Work around family life"],
  },
];

function AgentAvatar({ initial }: { initial: string }) {
  return (
    <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold relative overflow-hidden flex-shrink-0 bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-secondary/30">
      <svg viewBox="0 0 60 60" className="w-12 h-12 opacity-40" fill="#005faf">
        <circle cx="30" cy="20" r="10" />
        <path d="M10 50 Q10 35 30 35 Q50 35 50 50 Z" />
      </svg>
      <span className="absolute top-1 right-1 text-xs font-headline font-bold text-secondary">
        {initial}
      </span>
    </div>
  );
}

export default function Stories() {
  const { ref: heroRef, inView: heroInView } = useInView(0.1);
  const { ref: gridRef, inView: gridInView } = useInView(0.05);
  const { ref: ctaRef, inView: ctaInView } = useInView(0.2);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface-container to-background">
          <div className="absolute top-1/3 right-1/3 w-[600px] h-[600px] rounded-full bg-secondary-container/10 blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-secondary/[0.08] blur-[80px]" />
        </div>

        <div
          ref={heroRef}
          className={`relative max-w-5xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <span className="text-secondary font-body text-sm font-semibold tracking-widest uppercase">
            Real People. Real Wins.
          </span>
          <h1 className="font-headline text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-primary mt-2 leading-[0.95]">
            Agent Stories
          </h1>
          <p className="text-on-surface/60 text-lg sm:text-xl max-w-2xl mx-auto mt-6 font-body leading-relaxed">
            These are real SCF agents sharing real experiences.{" "}
            <span className="text-on-surface/40 italic text-sm">
              (Note: names and details are representative sample testimonials.)
            </span>
          </p>
        </div>
      </section>

      {/* Filter Tags */}
      <section className="py-6 bg-background border-y border-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-3">
          {["All Stories", "Career Changers", "Brand New Agents", "Industry Veterans", "Remote Workers"].map(
            (tag, i) => (
              <span
                key={tag}
                className={`text-xs font-body font-semibold tracking-wide uppercase px-4 py-2 rounded-full cursor-pointer transition-all duration-200 ${
                  i === 0
                    ? "bg-secondary text-white"
                    : "bg-surface-container text-on-surface/60 border border-primary/10 hover:border-secondary/40 hover:text-primary"
                }`}
              >
                {tag}
              </span>
            )
          )}
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 bg-background">
        <div ref={gridRef} className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {agents.map((agent, i) => (
            <div
              key={agent.name}
              className={`bg-white hover-card rounded-3xl border border-primary/5 overflow-hidden shadow-[0_4px_24px_rgba(13,37,62,0.06)] transition-all duration-700 ${
                gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Card Header */}
              <div className="p-6 flex items-center gap-4 border-b border-primary/5 bg-gradient-to-r from-surface-container/50 to-transparent">
                <AgentAvatar initial={agent.name[0]} />
                <div className="flex-1 min-w-0">
                  <h3 className="font-headline text-primary text-xl font-bold tracking-tight">
                    {agent.name}
                  </h3>
                  <p className="text-on-surface/50 text-sm font-body">
                    {agent.location} · Agent since {agent.joined}
                  </p>
                  <p className="text-on-surface/40 text-xs font-body mt-0.5">
                    {agent.prev}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-headline text-2xl font-bold tracking-tight text-secondary">
                    {agent.stat}
                  </div>
                  <div className="text-on-surface/40 text-xs font-body">
                    {agent.statLabel}
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div className="p-6">
                <blockquote className="text-on-surface/75 font-body leading-relaxed italic text-sm mb-6">
                  &ldquo;{agent.quote}&rdquo;
                </blockquote>

                {/* Highlight tags */}
                <div className="flex flex-wrap gap-2">
                  {agent.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs font-body font-semibold tracking-wide uppercase px-3 py-1 rounded-full bg-surface-container text-secondary"
                    >
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="py-24 bg-gradient-to-br from-primary to-primary-container relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-secondary/20 blur-[120px]" />
        <div
          className={`relative max-w-3xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <h2 className="font-headline text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-4">
            Your Story Starts Now
          </h2>
          <p className="text-white/60 text-lg font-body mb-10 leading-relaxed">
            Every agent above started exactly where you are. The only difference is they decided to go for it.
          </p>
          <Link
            href="/apply"
            className="gradient-button inline-block bg-white text-primary font-headline text-xl font-bold tracking-tight px-12 py-5 rounded-full hover:bg-surface-container shadow-[0_12px_40px_rgba(13,37,62,0.12)]"
          >
            Write Your Story
          </Link>
        </div>
      </section>
    </>
  );
}
