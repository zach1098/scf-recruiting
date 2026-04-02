"use client";

import { useState, useEffect, useRef } from "react";

// Confetti component
function Confetti() {
  const colors = ["#FF6B00", "#FFD700", "#00D4FF", "#39FF14", "#FF3366", "#FF6B00"];
  const pieces = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
      {pieces.map((i) => {
        const color = colors[i % colors.length];
        const left = `${Math.random() * 100}%`;
        const delay = `${Math.random() * 3}s`;
        const duration = `${3 + Math.random() * 4}s`;
        const size = 6 + Math.random() * 8;
        const shape = i % 3 === 0 ? "50%" : i % 3 === 1 ? "0%" : "2px";

        return (
          <div
            key={i}
            className="absolute top-0 confetti-piece"
            style={{
              left,
              width: `${size}px`,
              height: `${size}px`,
              background: color,
              borderRadius: shape,
              animationDelay: delay,
              animationDuration: duration,
            }}
          />
        );
      })}
    </div>
  );
}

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

const states = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware",
  "Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky",
  "Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi",
  "Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico",
  "New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania",
  "Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont",
  "Virginia","Washington","West Virginia","Wisconsin","Wyoming",
];

const hearAboutOptions = [
  "Social Media (Facebook, Instagram)",
  "LinkedIn",
  "Google Search",
  "Referral from an SCF Agent",
  "Job Board (Indeed, ZipRecruiter)",
  "YouTube",
  "Friend or Family",
  "Other",
];

export default function Apply() {
  const { ref: heroRef, inView: heroInView } = useInView(0.1);
  const { ref: formRef, inView: formInView } = useInView(0.1);

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    state: "",
    licensed: "",
    experience: "",
    hearAbout: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, formType: "agent-application" }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {submitted && <Confetti />}

      {/* Hero */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0A0F]">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-[#FF6B00]/10 blur-[100px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#FFD700]/8 blur-[80px]" />
        </div>

        <div
          ref={heroRef}
          className={`relative max-w-3xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <span className="text-[#FF6B00] font-[family-name:var(--font-oswald)] tracking-widest uppercase text-sm">
            The First Step
          </span>
          <h1 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-8xl tracking-wider text-white mt-2 leading-none">
            START YOUR
            <span className="block gradient-text-orange">APPLICATION</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto mt-4 font-[family-name:var(--font-barlow)] leading-relaxed">
            Takes about 3 minutes. No commitment, no fee, no pressure. Just tell us about yourself and we&apos;ll
            reach out.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-12 bg-[#050508] relative">
        <div ref={formRef} className={`max-w-2xl mx-auto px-4 sm:px-6 transition-all duration-700 ${formInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {submitted ? (
            /* Success State */
            <div className="glass-card rounded-3xl border border-[#39FF14]/30 p-10 sm:p-14 text-center">
              <div className="text-7xl mb-6">🎉</div>
              <h2 className="font-[family-name:var(--font-bebas)] text-5xl tracking-wider text-[#39FF14] mb-4">
                APPLICATION RECEIVED!
              </h2>
              <p className="text-white/70 text-lg font-[family-name:var(--font-barlow)] leading-relaxed mb-6">
                Welcome to the team (almost)! We received your application and our recruiting team will reach out
                within 1-2 business days. Check your email for a confirmation.
              </p>
              <p className="text-white/40 text-sm font-[family-name:var(--font-barlow)] mb-8">
                While you wait, explore what makes SCF tick.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/why-scf"
                  className="btn-primary bg-[#FF6B00] text-white font-[family-name:var(--font-oswald)] text-sm tracking-widest uppercase px-8 py-3 rounded-full hover:bg-[#FF8C33] transition-all duration-300"
                >
                  Why SCF →
                </a>
                <a
                  href="/stories"
                  className="text-white/60 hover:text-white text-sm font-[family-name:var(--font-oswald)] tracking-widest uppercase transition-colors duration-200"
                >
                  Read Agent Stories →
                </a>
              </div>
            </div>
          ) : (
            /* Application Form */
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-3xl border border-white/10 p-8 sm:p-12 space-y-6"
            >
              <h2 className="font-[family-name:var(--font-bebas)] text-3xl tracking-wider text-white mb-2">
                Tell Us About Yourself
              </h2>

              {error && (
                <div className="bg-red-500/20 border border-red-500/40 rounded-xl p-4 text-red-400 text-sm font-[family-name:var(--font-barlow)]">
                  {error}
                </div>
              )}

              {/* Grid fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white/60 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white font-[family-name:var(--font-barlow)] placeholder-white/30 focus:outline-none focus:border-[#FF6B00]/60 focus:bg-white/8 transition-all duration-200"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white/60 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white font-[family-name:var(--font-barlow)] placeholder-white/30 focus:outline-none focus:border-[#FF6B00]/60 focus:bg-white/8 transition-all duration-200"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white/60 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white font-[family-name:var(--font-barlow)] placeholder-white/30 focus:outline-none focus:border-[#FF6B00]/60 focus:bg-white/8 transition-all duration-200"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white/60 mb-2">
                    State *
                  </label>
                  <select
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full bg-[#12121A] border border-white/15 rounded-xl px-4 py-3 text-white font-[family-name:var(--font-barlow)] focus:outline-none focus:border-[#FF6B00]/60 transition-all duration-200 appearance-none"
                  >
                    <option value="" disabled>Select your state...</option>
                    {states.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Licensed */}
                <div>
                  <label className="block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white/60 mb-2">
                    Are You Licensed? *
                  </label>
                  <select
                    name="licensed"
                    required
                    value={formData.licensed}
                    onChange={handleChange}
                    className="w-full bg-[#12121A] border border-white/15 rounded-xl px-4 py-3 text-white font-[family-name:var(--font-barlow)] focus:outline-none focus:border-[#FF6B00]/60 transition-all duration-200 appearance-none"
                  >
                    <option value="" disabled>Choose one...</option>
                    <option value="Yes">Yes — I have my L&H license</option>
                    <option value="Working on it">Working on it</option>
                    <option value="No">No — but I want to get licensed</option>
                  </select>
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white/60 mb-2">
                    Years of Insurance Experience
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full bg-[#12121A] border border-white/15 rounded-xl px-4 py-3 text-white font-[family-name:var(--font-barlow)] focus:outline-none focus:border-[#FF6B00]/60 transition-all duration-200 appearance-none"
                  >
                    <option value="">No experience (that's okay!)</option>
                    <option value="Less than 1 year">Less than 1 year</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5-10 years">5-10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                </div>

                {/* How did you hear */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white/60 mb-2">
                    How Did You Hear About Us?
                  </label>
                  <select
                    name="hearAbout"
                    value={formData.hearAbout}
                    onChange={handleChange}
                    className="w-full bg-[#12121A] border border-white/15 rounded-xl px-4 py-3 text-white font-[family-name:var(--font-barlow)] focus:outline-none focus:border-[#FF6B00]/60 transition-all duration-200 appearance-none"
                  >
                    <option value="">Select one...</option>
                    {hearAboutOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-[family-name:var(--font-oswald)] tracking-widest uppercase text-white/60 mb-2">
                    Anything Else You&apos;d Like Us to Know?
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your goals, background, or any questions you have..."
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white font-[family-name:var(--font-barlow)] placeholder-white/30 focus:outline-none focus:border-[#FF6B00]/60 focus:bg-white/8 transition-all duration-200 resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full bg-[#FF6B00] text-white font-[family-name:var(--font-bebas)] text-2xl tracking-widest py-5 rounded-full hover:bg-[#FF8C33] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 glow-orange"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    SENDING...
                  </span>
                ) : (
                  "SUBMIT APPLICATION →"
                )}
              </button>

              <p className="text-white/30 text-xs text-center font-[family-name:var(--font-barlow)]">
                By submitting, you agree to be contacted by Steel City Financial. We never spam — pinky promise.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
