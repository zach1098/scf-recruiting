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
    duration: "1-2 weeks",
    icon: "🤝",
  },
  {
    number: "05",
    title: "Start Selling with SCF Support",
    subtitle: "The Best Part",
    desc: "You're live. Leads start flowing from day one. Your mentor walks your first calls with you. The Vault CRM tracks everything. Our training library covers every sales scenario you'll hit. You are not alone — and you will succeed. Your first week on the phone, you get a sale. That's the SCF standard.",
    tips: [
      "Inbound leads are assigned the moment you're appointed",
      "Your mentor does live call reviews with you",
      "Weekly team training calls keep you sharp",
      "Your first week on the phone, you get a sale",
    ],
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
        <div className="absolute inset-0 bg-gradient-to-b from-surface-container to-background">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-secondary/[0.08] blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary-container/10 blur-[80px]" />
        </div>

        <div
          ref={heroRef}
          className={`relative max-w-5xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <span className="text-secondary font-body text-sm font-semibold tracking-widest uppercase">
            Your Roadmap
          </span>
          <h1 className="font-headline text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-primary mt-2 leading-[0.95]">
            From Zero to
            <span className="block text-secondary">Selling Agent</span>
          </h1>
          <p className="text-on-surface/60 text-lg sm:text-xl max-w-2xl mx-auto mt-6 font-body leading-relaxed">
            No experience needed. Most people complete this entire process in 4-6 weeks. We&apos;ll guide you through every single step.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href="/apply"
              className="btn-shine bg-secondary text-white font-body text-sm font-semibold tracking-wide px-8 py-3 rounded-full hover:bg-primary transition-all duration-300"
            >
              Already Licensed? Apply Now
            </Link>
            <a
              href="#step-1"
              className="text-on-surface/60 hover:text-secondary text-sm font-body font-medium tracking-wide transition-colors duration-200"
            >
              Need Your License? Start Here &rarr;
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Timeline */}
      <section id="step-1" className="py-20 bg-background relative">
        <div ref={timelineRef} className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative">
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
                      className="absolute left-0 sm:left-0 top-6 w-12 h-12 sm:w-20 sm:h-20 rounded-full flex items-center justify-center font-headline text-2xl sm:text-3xl font-bold tracking-tight z-10 hidden sm:flex bg-surface-container border-2 border-secondary text-secondary shadow-[0_0_20px_rgba(0,95,175,0.15)]"
                    >
                      {step.number}
                    </div>

                    {/* Card */}
                    <div className="bg-white hover-card rounded-3xl border border-primary/5 p-6 sm:p-8 shadow-[0_4px_24px_rgba(13,37,62,0.06)]">
                      {/* Mobile step number */}
                      <div className="flex items-center gap-3 mb-4 sm:hidden">
                        <span className="text-4xl font-headline font-bold tracking-tight text-secondary">
                          {step.number}
                        </span>
                        <div className="text-3xl">{step.icon}</div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="hidden sm:block text-3xl mt-1">{step.icon}</div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            <h2 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                              {step.title}
                            </h2>
                            <span className="text-xs font-body font-semibold tracking-wide uppercase px-3 py-1 rounded-full bg-surface-container text-secondary">
                              ⏱ {step.duration}
                            </span>
                          </div>
                          <p className="text-on-surface/70 font-body font-medium text-sm uppercase tracking-wide mb-3">
                            {step.subtitle}
                          </p>
                          <p className="text-on-surface/70 font-body leading-relaxed mb-6">
                            {step.desc}
                          </p>
                          <div className="rounded-xl p-4 bg-surface-container/60 border border-secondary/10">
                            <p className="text-xs font-body font-semibold tracking-widest uppercase mb-3 text-secondary">
                              Pro Tips
                            </p>
                            <ul className="space-y-2">
                              {step.tips.map((tip) => (
                                <li
                                  key={tip}
                                  className="flex items-start gap-2 text-sm text-on-surface/70 font-body"
                                >
                                  <span className="text-secondary mt-0.5 flex-shrink-0">✓</span>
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
      <section className="py-20 bg-surface-container/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[80px]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-primary text-center mb-12">
            Quick Answers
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
                className="bg-white rounded-2xl p-6 border border-primary/5 shadow-[0_4px_24px_rgba(13,37,62,0.06)]"
              >
                <h3 className="font-headline font-bold tracking-tight text-primary mb-2">{item.q}</h3>
                <p className="text-on-surface/60 text-sm font-body leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual CTA */}
      <section ref={ctaRef} className="py-24 bg-gradient-to-br from-primary to-primary-container relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-secondary/15 blur-[120px]" />
        </div>
        <div
          className={`relative max-w-4xl mx-auto px-4 sm:px-6 transition-all duration-700 ${ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <h2 className="font-headline text-4xl sm:text-6xl font-extrabold tracking-tight text-white text-center mb-4">
            Ready to Move?
          </h2>
          <p className="text-white/60 text-lg font-body text-center mb-12 leading-relaxed">
            Choose your path. Either way, we&apos;ve got you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 flex flex-col gap-4">
              <div className="text-4xl">⚡</div>
              <h3 className="font-headline text-2xl font-bold tracking-tight text-white">
                Already Licensed
              </h3>
              <p className="text-white/60 text-sm font-body leading-relaxed flex-1">
                Skip the line. If you have your Life & Health license, you can apply right now and be selling with SCF
                in as little as 2 weeks.
              </p>
              <Link
                href="/apply"
                className="btn-shine bg-white text-primary font-body text-sm font-semibold tracking-wide px-6 py-3 rounded-full text-center hover:bg-surface-container transition-all duration-300"
              >
                Skip to Apply &rarr;
              </Link>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 flex flex-col gap-4">
              <div className="text-4xl">🎓</div>
              <h3 className="font-headline text-2xl font-bold tracking-tight text-white">
                Need to Get Licensed
              </h3>
              <p className="text-white/60 text-sm font-body leading-relaxed flex-1">
                No license yet? No problem. Apply now and let us know where you are in the process. We&apos;ll guide you
                through every step.
              </p>
              <Link
                href="/apply"
                className="btn-shine bg-secondary-container text-primary font-body text-sm font-semibold tracking-wide px-6 py-3 rounded-full text-center hover:bg-white transition-all duration-300"
              >
                We&apos;ll Guide You &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
