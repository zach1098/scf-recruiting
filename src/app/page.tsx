"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Animated counter hook
function useCounter(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// Intersection observer hook
function useInView(threshold = 0.2) {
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

const stats = [
  { value: 500, suffix: "+", label: "Agents Nationwide", prefix: "" },
  { value: 50, suffix: "", label: "States Licensed", prefix: "" },
  { value: 85, suffix: "K+", label: "Avg. First-Year Earnings", prefix: "$" },
];

const whyPoints = [
  {
    icon: "🎯",
    title: "Inbound Leads",
    desc: "No cold calling. Ever. We bring the clients to you.",
    color: "#FF6B00",
  },
  {
    icon: "🏆",
    title: "Top Commissions",
    desc: "Competitive rates with a clear path to six figures.",
    color: "#FFD700",
  },
  {
    icon: "💻",
    title: "The Vault CRM",
    desc: "Cutting-edge AI tools built for modern agents.",
    color: "#00D4FF",
  },
  {
    icon: "🌎",
    title: "Work Anywhere",
    desc: "100% remote. Your office is wherever you are.",
    color: "#39FF14",
  },
  {
    icon: "🎓",
    title: "Day-One Mentorship",
    desc: "Real training from agents who've done it. Not a handbook.",
    color: "#FF6B00",
  },
  {
    icon: "🚀",
    title: "Rapid Growth",
    desc: "Build your own team and earn overrides. The ceiling is yours.",
    color: "#FFD700",
  },
];

const testimonials = [
  {
    name: "Marcus T.",
    role: "Agent since 2023 · Atlanta, GA",
    quote:
      "The inbound lead program changed everything. I was terrified of cold calling. SCF fixed that. First month I closed 8 policies. By month six I was at $12K/month.",
    stat: "$12K/mo in 6 months",
    color: "#FF6B00",
  },
  {
    name: "Priya S.",
    role: "Agent since 2022 · Remote",
    quote:
      "I left my corporate job not knowing if this was crazy. Three years later I work from my kitchen table, I own my schedule, and I made more last year than I ever thought possible.",
    stat: "Left corporate, no regrets",
    color: "#00D4FF",
  },
  {
    name: "Derek W.",
    role: "Agent since 2024 · Houston, TX",
    quote:
      "Came in with zero insurance experience. The training is real. My mentor answered my texts at 9pm the first week. That's the culture here — we actually want each other to win.",
    stat: "Zero experience → licensed in 30 days",
    color: "#FFD700",
  },
];

export default function Home() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const count0 = useCounter(stats[0].value, 2000, statsVisible);
  const count1 = useCounter(stats[1].value, 1500, statsVisible);
  const count2 = useCounter(stats[2].value, 2500, statsVisible);
  const counts = [count0, count1, count2];

  const { ref: whyRef, inView: whyInView } = useInView();
  const { ref: testRef, inView: testInView } = useInView();
  const { ref: ctaRef, inView: ctaInView } = useInView();

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background mesh gradient */}
        <div className="absolute inset-0 bg-[#0A0A0F]">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[#FF6B00]/10 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#00D4FF]/10 blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#FFD700]/5 blur-[150px]" />
        </div>

        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#FF6B00 1px, transparent 1px), linear-gradient(90deg, #FF6B00 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/40 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
            <span className="text-[#FF6B00] text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase">
              Now Recruiting Nationwide
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-[family-name:var(--font-bebas)] text-7xl sm:text-8xl md:text-[10rem] leading-none tracking-wider mb-6 animate-fade-in-up delay-100">
            <span className="block text-white">BUILD YOUR</span>
            <span className="block gradient-text-orange glow-text-orange">CAREER.</span>
            <span className="block text-white">YOUR WAY.</span>
          </h1>

          <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-[family-name:var(--font-barlow)] leading-relaxed animate-fade-in-up delay-200">
            Steel City Financial gives you inbound leads, killer technology, real mentorship, and the freedom to build a
            life on your own terms. No cold calls. No cubicles. Just results.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <Link
              href="/apply"
              className="btn-primary bg-[#FF6B00] text-white font-[family-name:var(--font-oswald)] text-base tracking-widest uppercase px-10 py-4 rounded-full hover:bg-[#FF8C33] transition-all duration-300 glow-orange animate-pulse-glow"
            >
              Apply Now — It's Free
            </Link>
            <Link
              href="/why-scf"
              className="group flex items-center gap-2 text-white/70 hover:text-white font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase transition-colors duration-200"
            >
              Why SCF?{" "}
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </div>

          {/* Floating badges */}
          <div className="mt-16 flex flex-wrap justify-center gap-4 animate-fade-in-up delay-400">
            {["No Cold Calling", "Work 100% Remote", "50 States Licensed", "Real Leads Provided"].map((badge) => (
              <span
                key={badge}
                className="glass-card text-white/70 text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase px-4 py-2 rounded-full border border-white/10"
              >
                ✓ {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
          <span className="text-white/30 text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* TICKER TAPE */}
      <div className="bg-[#FF6B00] py-3 overflow-hidden">
        <div className="ticker-wrapper">
          <div className="ticker-content animate-marquee whitespace-nowrap">
            {Array(4)
              .fill(null)
              .map((_, i) => (
                <span key={i} className="inline-flex items-center">
                  {[
                    "INBOUND LEADS",
                    "TOP COMMISSIONS",
                    "100% REMOTE",
                    "50 STATES",
                    "REAL MENTORSHIP",
                    "THE VAULT CRM",
                    "AGENT-FIRST CULTURE",
                    "ZERO COLD CALLING",
                  ].map((item) => (
                    <span
                      key={item}
                      className="font-[family-name:var(--font-bebas)] text-lg tracking-[0.2em] text-white mx-6"
                    >
                      ★ {item}
                    </span>
                  ))}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* STATS */}
      <section className="py-24 bg-[#0A0A0F] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-[400px] h-[400px] rounded-full bg-[#FF6B00]/5 blur-[80px]" />
        </div>
        <div ref={statsRef} className="relative max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-700 ${statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="text-6xl sm:text-7xl font-[family-name:var(--font-bebas)] tracking-wider mb-2">
                <span className="gradient-text-orange">
                  {stat.prefix}{counts[i]}{stat.suffix}
                </span>
              </div>
              <p className="text-white/60 font-[family-name:var(--font-oswald)] tracking-widest uppercase text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY SCF HIGHLIGHTS */}
      <section className="py-24 bg-[#050508] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#00D4FF]/5 blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-[#FF6B00] font-[family-name:var(--font-oswald)] tracking-widest uppercase text-sm">
              The SCF Difference
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl tracking-wider text-white mt-2">
              WHY TOP AGENTS CHOOSE US
            </h2>
          </div>

          <div
            ref={whyRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {whyPoints.map((point, i) => (
              <div
                key={point.title}
                className={`glass-card card-hover rounded-2xl p-8 transition-all duration-700 ${
                  whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: `${point.color}20`, border: `1px solid ${point.color}40` }}
                >
                  {point.icon}
                </div>
                <h3
                  className="font-[family-name:var(--font-oswald)] text-xl tracking-wide mb-2"
                  style={{ color: point.color }}
                >
                  {point.title}
                </h3>
                <p className="text-white/60 text-sm font-[family-name:var(--font-barlow)] leading-relaxed">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/why-scf"
              className="btn-primary inline-block border border-[#FF6B00] text-[#FF6B00] font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase px-8 py-3 rounded-full hover:bg-[#FF6B00] hover:text-white transition-all duration-300"
            >
              See Everything We Offer →
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#0A0A0F] relative overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#FFD700]/5 blur-[120px]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-[#FFD700] font-[family-name:var(--font-oswald)] tracking-widest uppercase text-sm">
              Real Agents. Real Results.
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl tracking-wider text-white mt-2">
              WHAT AGENTS ARE SAYING
            </h2>
          </div>

          <div ref={testRef} className="relative min-h-[280px]">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`absolute inset-0 transition-all duration-700 ${
                  i === activeTestimonial ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                } ${testInView ? "" : "opacity-0 translate-y-8"}`}
              >
                <div
                  className="glass-card rounded-3xl p-8 sm:p-12 border"
                  style={{ borderColor: `${t.color}30` }}
                >
                  <div className="flex items-start gap-4 mb-6">
                    {/* Avatar placeholder */}
                    <div
                      className="w-14 h-14 rounded-full flex-shrink-0 flex items-center justify-center text-2xl font-bold text-white"
                      style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-oswald)] text-white text-lg tracking-wide">
                        {t.name}
                      </p>
                      <p className="text-white/50 text-sm font-[family-name:var(--font-barlow)]">{t.role}</p>
                    </div>
                    <div
                      className="ml-auto hidden sm:block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase px-3 py-1 rounded-full"
                      style={{ background: `${t.color}20`, color: t.color }}
                    >
                      {t.stat}
                    </div>
                  </div>
                  <blockquote className="text-white/80 text-lg font-[family-name:var(--font-barlow)] leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === activeTestimonial ? "w-8 h-2 bg-[#FF6B00]" : "w-2 h-2 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/stories"
              className="text-white/50 hover:text-white text-sm font-[family-name:var(--font-oswald)] tracking-widest uppercase transition-colors duration-200"
            >
              Read More Stories →
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-10" />
        <div className="absolute inset-0 bg-[#0A0A0F]/70" />

        <div
          ref={ctaRef}
          className={`relative max-w-4xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${
            ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-8xl tracking-wider text-white mb-4">
            READY TO WIN?
          </h2>
          <p className="text-white/70 text-xl font-[family-name:var(--font-barlow)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of agents who stopped dreaming and started building. Apply in minutes. No experience required —
            just ambition.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/apply"
              className="btn-primary bg-[#FF6B00] text-white font-[family-name:var(--font-bebas)] text-2xl tracking-widest px-12 py-5 rounded-full hover:bg-[#FF8C33] transition-all duration-300 glow-orange"
            >
              APPLY NOW
            </Link>
            <Link
              href="/become-an-agent"
              className="text-white/60 hover:text-white text-sm font-[family-name:var(--font-oswald)] tracking-widest uppercase transition-colors duration-200"
            >
              Not licensed yet? We'll guide you →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
