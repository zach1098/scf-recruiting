"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useInView(threshold = 0.15) {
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

const steps = [
  {
    number: "01",
    title: "Get Your Life & Health License",
    subtitle: "The Starting Line",
    desc: "Before you can sell insurance, you need your state Life & Health license. This involves completing a pre-licensing education course (typically 20-40 hours online) and then sitting for your state exam. Don't worry — it's more approachable than it sounds, and we'll point you toward the best study resources.",
    tips: [
      "Use Kaplan, ExamFX, or StateRequirement.com for pre-licensing courses",
      "Most states require 20-40 hours of pre-licensing education",
      "Courses are available 100% online and self-paced",
      "Budget: $100-$200 for courses + exam fee",
    ],
    color: "#FF6B00",
    duration: "2-4 weeks",
    icon: "📚",
  },
  {
    number: "02",
    title: "Pass Your State Exam",
    subtitle: "Show What You Know",
    desc: "The state licensing exam tests your knowledge of insurance concepts, regulations, and ethics. It's multiple choice, proctored, and typically 150 questions. Most candidates who properly study pass on their first attempt. Fail? You can retake it. We've seen people pass within a week of starting study.",
    tips: [
      "Take practice tests — that's the biggest predictor of success",
      "Focus on ethics questions; they're worth a lot",
      "Most exams are 2-3 hours, computer-based at a testing center",
      "You'll receive your results immediately after finishing",
    ],
    color: "#FFD700",
    duration: "1-2 days",
    icon: "🎯",
  },
  {
    number: "03",
    title: "Complete Carrier Certifications",
    subtitle: "Carrier-Specific Training",
    desc: "Each insurance carrier requires their own certification training before you can sell their products. For Medicare specifically, you'll complete AHIP (America's Health Insurance Plans) certification annually. Most carrier certifications are online and take 2-4 hours each. SCF will tell you exactly which ones you need.",
    tips: [
      "AHIP certification is required for Medicare sales — done online, ~4 hours",
      "Most carrier certifications are free and self-paced online",
      "Complete these BEFORE your carrier appointments",
      "SCF provides a checklist of exactly what you need",
    ],
    color: "#00D4FF",
    duration: "1-2 weeks",
    icon: "🏅",
  },
  {
    number: "04",
    title: "Get Appointed with Carriers",
    subtitle: "SCF Handles This For You",
    desc: "Carrier appointment is the formal process of being approved by an insurance company to sell their products. This involves background checks, application review, and E&O insurance. The good news: SCF handles the entire contracting and appointment process for you. You don't have to figure out this maze alone.",
    tips: [
      "SCF submits your contracting applications on your behalf",
      "E&O (Errors & Omissions) insurance is required — we'll guide you to affordable options",
      "Background checks are standard and typically quick",
      "Appointments usually take 1-2 weeks to process",
    ],
    color: "#39FF14",
    duration: "1-2 weeks",
    icon: "🤝",
  },
  {
    number: "05",
    title: "Start Selling with SCF Support",
    subtitle: "The Best Part",
    desc: "You're live. Leads start flowing from day one. Your mentor walks your first calls with you. The Vault CRM tracks everything. Our training library covers every sales scenario you'll hit. You are not alone — and you will succeed. Most SCF agents close their first policy within 30-60 days of getting started.",
    tips: [
      "Inbound leads are assigned the moment you're appointed",
      "Your mentor does live call reviews with you",
      "Weekly team training calls keep you sharp",
      "Our average agent closes their first policy in under 45 days",
    ],
    color: "#FF6B00",
    duration: "You're earning!",
    icon: "🚀",
  },
];

export default function BecomeAnAgent() {
  const { ref: heroRef, inView: heroInView } = useInView(0.1);
  const { ref: timelineRef, inView: timelineInView } = useInView(0.05);
  const { ref: ctaRef, inView: ctaInView } = useInView(0.2);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0A0F]">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-[#00D4FF]/10 blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#FF6B00]/8 blur-[80px]" />
        </div>

        <div
          ref={heroRef}
          className={`relative max-w-5xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <span className="text-[#00D4FF] font-[family-name:var(--font-oswald)] tracking-widest uppercase text-sm">
            Your Roadmap
          </span>
          <h1 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-8xl md:text-9xl tracking-wider text-white mt-2 leading-none">
            FROM ZERO TO
            <span className="block gradient-text-electric">SELLING AGENT</span>
          </h1>
          <p className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mt-6 font-[family-name:var(--font-barlow)] leading-relaxed">
            No experience needed. Most people complete this entire process in 4-6 weeks. We&apos;ll guide you through every single step.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href="/apply"
              className="btn-primary bg-[#FF6B00] text-white font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase px-8 py-3 rounded-full hover:bg-[#FF8C33] transition-all duration-300 glow-orange"
            >
              Already Licensed? Apply Now
            </Link>
            <a
              href="#step-1"
              className="text-white/60 hover:text-white text-sm font-[family-name:var(--font-oswald)] tracking-widest uppercase transition-colors duration-200"
            >
              Need Your License? Start Here →
            </a>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="step-1" className="py-20 bg-[#050508] relative">
        <div ref={timelineRef} className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-10 top-0 bottom-0 w-0.5 timeline-line hidden sm:block" />

            <div className="space-y-8">
              {steps.map((step, i) => (
                <div
                  key={step.number}
                  id={`step-${i + 1}`}
                  className={`relative transition-all duration-700 ${
                    timelineInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
                  }`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div className="sm:pl-24">
                    {/* Step number bubble */}
                    <div
                      className="absolute left-0 sm:left-0 top-6 w-12 h-12 sm:w-20 sm:h-20 rounded-full flex items-center justify-center font-[family-name:var(--font-bebas)] text-2xl sm:text-3xl tracking-wider z-10 hidden sm:flex"
                      style={{
                        background: `radial-gradient(circle, ${step.color}30, ${step.color}10)`,
                        border: `2px solid ${step.color}`,
                        color: step.color,
                        boxShadow: `0 0 20px ${step.color}40`,
                      }}
                    >
                      {step.number}
                    </div>

                    {/* Card */}
                    <div
                      className="glass-card card-hover rounded-3xl border p-6 sm:p-8"
                      style={{ borderColor: `${step.color}30` }}
                    >
                      {/* Mobile step number */}
                      <div className="flex items-center gap-3 mb-4 sm:hidden">
                        <span
                          className="text-4xl font-[family-name:var(--font-bebas)] tracking-wider"
                          style={{ color: step.color }}
                        >
                          {step.number}
                        </span>
                        <div className="text-3xl">{step.icon}</div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="hidden sm:block text-3xl mt-1">{step.icon}</div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            <h2
                              className="font-[family-name:var(--font-bebas)] text-3xl tracking-wider"
                              style={{ color: step.color }}
                            >
                              {step.title}
                            </h2>
                            <span
                              className="text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase px-3 py-1 rounded-full"
                              style={{ background: `${step.color}20`, color: step.color }}
                            >
                              ⏱ {step.duration}
                            </span>
                          </div>
                          <p className="text-white font-[family-name:var(--font-oswald)] tracking-wide text-sm uppercase mb-3">
                            {step.subtitle}
                          </p>
                          <p className="text-white/70 font-[family-name:var(--font-barlow)] leading-relaxed mb-6">
                            {step.desc}
                          </p>
                          <div
                            className="rounded-xl p-4"
                            style={{ background: `${step.color}10`, border: `1px solid ${step.color}20` }}
                          >
                            <p
                              className="text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase mb-3"
                              style={{ color: step.color }}
                            >
                              Pro Tips
                            </p>
                            <ul className="space-y-2">
                              {step.tips.map((tip) => (
                                <li
                                  key={tip}
                                  className="flex items-start gap-2 text-sm text-white/70 font-[family-name:var(--font-barlow)]"
                                >
                                  <span style={{ color: step.color }} className="mt-0.5 flex-shrink-0">
                                    ✓
                                  </span>
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick answers */}
      <section className="py-20 bg-[#0A0A0F] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#FFD700]/5 blur-[80px]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl tracking-wider text-white text-center mb-12">
            QUICK ANSWERS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                q: "How much does it cost to get licensed?",
                a: "Total investment is typically $200-$400 covering the pre-licensing course, exam fee, and license application. SCF doesn't charge you anything to join.",
              },
              {
                q: "How long does the whole process take?",
                a: "Most people complete everything in 4-6 weeks. Motivated candidates have done it in 2-3 weeks. It's entirely up to how fast you want to go.",
              },
              {
                q: "Do I need prior sales or insurance experience?",
                a: "Nope. We have top-performing agents who came from retail, teaching, military, real estate, and everything in between. What matters is drive.",
              },
              {
                q: "What if I fail the state exam?",
                a: "You retake it. Most states allow unlimited retakes. We provide study resources and mock exams to get you there. It's not a one-shot deal.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="glass-card rounded-2xl p-6 border border-white/10"
              >
                <h3 className="font-[family-name:var(--font-oswald)] tracking-wide text-white mb-2">{item.q}</h3>
                <p className="text-white/60 text-sm font-[family-name:var(--font-barlow)] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual CTA */}
      <section ref={ctaRef} className="py-24 bg-[#050508] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#FF6B00]/8 blur-[120px]" />
        </div>
        <div
          className={`relative max-w-4xl mx-auto px-4 sm:px-6 transition-all duration-700 ${ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl tracking-wider text-white text-center mb-4">
            READY TO MOVE?
          </h2>
          <p className="text-white/60 text-lg font-[family-name:var(--font-barlow)] text-center mb-12 leading-relaxed">
            Choose your path. Either way, we&apos;ve got you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass-card rounded-3xl p-8 border border-[#FF6B00]/30 flex flex-col gap-4">
              <div className="text-4xl">⚡</div>
              <h3 className="font-[family-name:var(--font-bebas)] text-3xl tracking-wider text-[#FF6B00]">
                Already Licensed
              </h3>
              <p className="text-white/60 text-sm font-[family-name:var(--font-barlow)] leading-relaxed flex-1">
                Skip the line. If you have your Life & Health license, you can apply right now and be selling with SCF
                in as little as 2 weeks.
              </p>
              <Link
                href="/apply"
                className="btn-primary bg-[#FF6B00] text-white font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase px-6 py-3 rounded-full text-center hover:bg-[#FF8C33] transition-all duration-300 glow-orange"
              >
                Skip to Apply →
              </Link>
            </div>
            <div className="glass-card rounded-3xl p-8 border border-[#00D4FF]/30 flex flex-col gap-4">
              <div className="text-4xl">🎓</div>
              <h3 className="font-[family-name:var(--font-bebas)] text-3xl tracking-wider text-[#00D4FF]">
                Need to Get Licensed
              </h3>
              <p className="text-white/60 text-sm font-[family-name:var(--font-barlow)] leading-relaxed flex-1">
                No license yet? No problem. Apply now and let us know where you are in the process. We&apos;ll guide you
                through every step.
              </p>
              <Link
                href="/apply"
                className="btn-primary bg-[#00D4FF] text-[#050508] font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase px-6 py-3 rounded-full text-center hover:bg-[#33DDFF] transition-all duration-300 glow-electric"
              >
                We&apos;ll Guide You →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
