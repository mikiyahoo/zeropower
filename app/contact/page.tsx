"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Loader2,
} from "lucide-react";

/* ─── Variants ───────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

/* ─── FAQ Item ────────────────────────────────────────────────────────── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", backdropFilter: "blur(12px)" }}
    >
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
        <p className="font-semibold text-foreground">{q}</p>
        {open ? <ChevronUp size={18} className="text-[var(--brand-primary)] flex-shrink-0" /> : <ChevronDown size={18} className="text-foreground/40 flex-shrink-0" />}
      </button>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
        <p className="px-6 pb-5 text-foreground/60 text-sm leading-relaxed">{a}</p>
      </motion.div>
    </div>
  );
}

/* ─── Multi-Step Form ─────────────────────────────────────────────────── */
type FormData = {
  fullName: string;
  company: string;
  email: string;
  website: string;
  budget: string;
  goal: string;
  timeline: string;
  message: string;
};

const initialForm: FormData = {
  fullName: "",
  company: "",
  email: "",
  website: "",
  budget: "",
  goal: "",
  timeline: "",
  message: "",
};

export default function ContactPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const set = (field: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          company: form.company,
          subject: `Growth Strategy Application — ${form.goal}`,
          message: `Budget: ${form.budget}\nGoal: ${form.goal}\nTimeline: ${form.timeline}\nWebsite: ${form.website}\n\n${form.message}`,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl px-4 py-3 text-sm text-foreground bg-transparent border border-[var(--glass-border)] focus:outline-none focus:border-[var(--brand-primary)] focus:ring-1 focus:ring-[var(--brand-primary)] transition-colors placeholder:text-foreground/30";

  const radioClass = (active: boolean) =>
    `flex-1 cursor-pointer rounded-xl border px-4 py-3 text-sm font-medium text-center transition-all duration-200 ${
      active
        ? "border-[var(--brand-primary)] text-[var(--brand-primary)] bg-[color-mix(in_srgb,var(--brand-primary)_10%,transparent)]"
        : "border-[var(--glass-border)] text-foreground/60 hover:border-[var(--brand-primary)]/50"
    }`;

  return (
    <main className="overflow-hidden">
      {/* ═══════════════════════════════════ HERO ══════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center pt-28 pb-20 overflow-hidden bg-background"
      >
        <motion.div style={{ y: bgY }} aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[150px] opacity-[0.14] bg-[var(--brand-primary)]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[350px] rounded-full blur-[130px] opacity-[0.08] bg-[var(--brand-accent)]" />
        </motion.div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 container-shell text-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl mx-auto space-y-6">
            <motion.div variants={fadeUp}>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border text-[var(--brand-primary)]"
                style={{
                  background: "color-mix(in srgb, var(--brand-primary) 10%, transparent)",
                  borderColor: "color-mix(in srgb, var(--brand-primary) 35%, transparent)",
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)] animate-pulse shadow-[0_0_8px_var(--brand-glow)]" />
                Let's Talk Growth
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-foreground"
            >
              Ready To Scale With{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-hero)" }}>
                Strategic Influence?
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-base sm:text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              Tell us about your goals, and our team will design a custom growth
              strategy tailored to your brand.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_4px_rgba(124,58,237,0.45)]"
                style={{ background: "var(--gradient-hero)" }}
              >
                Schedule Strategy Call <ArrowRight size={16} />
              </a>
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold border border-[var(--brand-primary)] text-[var(--brand-primary)] transition-all duration-300 hover:bg-[var(--surface)]"
              >
                Scroll to Apply
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ WHO WE WORK WITH ════════════════════════ */}
      <section className="relative py-20 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div aria-hidden className="pointer-events-none absolute right-0 top-0 w-[350px] h-[350px] rounded-full blur-[130px] opacity-[0.07] bg-[var(--brand-accent)]" />
        <div className="container-shell relative z-10 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-5">
              <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)]">
                Our Partners
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-foreground">
                Who We Work With
              </motion.h2>
              <motion.p variants={fadeUp} className="text-foreground/60 leading-relaxed">
                If that sounds like you — we're ready to talk.
              </motion.p>
            </motion.div>

            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
              {[
                "Are serious about measurable, scalable growth",
                "Understand that marketing is a strategic investment",
                "Value long-term partnerships over short-term tactics",
                "Are ready to commit to a structured growth process",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-3 rounded-xl p-4"
                  style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", backdropFilter: "blur(10px)" }}
                >
                  <CheckCircle2 size={16} className="text-[var(--brand-primary)] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground/70">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ APPLICATION FORM ════════════════════════ */}
      <section id="apply" className="relative py-24 bg-background overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full blur-[150px] opacity-[0.10] bg-[var(--brand-primary)]" />
        </div>
        <div className="container-shell relative z-10 max-w-2xl mx-auto">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3">
              Application
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-foreground">
              Apply For A Strategy Consultation
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-3 text-foreground/60">
              We review applications within 24–48 hours.
            </motion.p>
          </motion.div>

          {/* Form card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl p-8 sm:p-10"
            style={{
              background: "var(--glass-bg)",
              border: "1px solid var(--glass-border)",
              backdropFilter: "blur(20px)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {/* Step indicator */}
            {!submitted && (
              <div className="flex items-center justify-between mb-8">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex-1 flex items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                        s < step
                          ? "bg-[var(--brand-primary)] text-white"
                          : s === step
                          ? "text-white shadow-[0_0_12px_var(--brand-glow)]"
                          : "bg-[var(--glass-bg)] border border-[var(--glass-border)] text-foreground/40"
                      }`}
                      style={s === step ? { background: "var(--gradient-hero)" } : {}}
                    >
                      {s < step ? <CheckCircle2 size={14} /> : s}
                    </div>
                    {s < 3 && (
                      <div
                        className="flex-1 h-px mx-2 transition-colors duration-500"
                        style={{ background: s < step ? "var(--brand-primary)" : "var(--glass-border)" }}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Step labels */}
            {!submitted && (
              <p className="text-xs font-semibold text-[var(--brand-primary)] uppercase tracking-widest mb-6">
                {step === 1 ? "Step 1 — Basic Info" : step === 2 ? "Step 2 — Business Insight" : "Step 3 — Campaign Readiness"}
              </p>
            )}

            {/* Success */}
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  <CheckCircle2 size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Application Received!</h3>
                <p className="text-foreground/60 leading-relaxed">
                  Our team will review your application and reach out within 24–48 hours
                  to schedule your strategy consultation.
                </p>
              </motion.div>
            ) : (
              <>
                {/* STEP 1 */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2">Full Name *</label>
                        <input className={inputClass} placeholder="Your name" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2">Company</label>
                        <input className={inputClass} placeholder="Brand / Company" value={form.company} onChange={(e) => set("company", e.target.value)} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2">Email Address *</label>
                      <input type="email" className={inputClass} placeholder="you@company.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2">Website / Social Media</label>
                      <input className={inputClass} placeholder="https://yourwebsite.com" value={form.website} onChange={(e) => set("website", e.target.value)} />
                    </div>
                    <button
                      onClick={() => {
                        if (!form.fullName || !form.email) return;
                        setStep(2);
                      }}
                      className="w-full mt-2 py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(124,58,237,0.35)]"
                      style={{ background: "var(--gradient-hero)" }}
                    >
                      Continue <ChevronRight size={16} />
                    </button>
                  </motion.div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-3">Monthly Marketing Budget</label>
                      <div className="flex flex-wrap gap-3">
                        {["Br 2,500 – Br 5,000", "Br 5,000 – Br 10,000", "Br 10,000+"].map((b) => (
                          <button key={b} type="button" onClick={() => set("budget", b)} className={radioClass(form.budget === b)}>
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-3">Primary Goal</label>
                      <div className="flex flex-wrap gap-3">
                        {["Brand Awareness", "Lead Generation", "Direct Sales", "Product Launch"].map((g) => (
                          <button key={g} type="button" onClick={() => set("goal", g)} className={radioClass(form.goal === g)}>
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button onClick={() => setStep(1)} className="flex-1 py-3.5 rounded-xl font-semibold border border-[var(--glass-border)] text-foreground/60 hover:border-[var(--brand-primary)] transition-colors">
                        Back
                      </button>
                      <button
                        onClick={() => { if (!form.budget || !form.goal) return; setStep(3); }}
                        className="flex-1 py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                        style={{ background: "var(--gradient-hero)" }}
                      >
                        Continue <ChevronRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-3">When do you want to launch?</label>
                      <div className="flex flex-wrap gap-3">
                        {["Immediately", "Within 30 Days", "Within 90 Days"].map((t) => (
                          <button key={t} type="button" onClick={() => set("timeline", t)} className={radioClass(form.timeline === t)}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2">Describe Your Growth Goals</label>
                      <textarea
                        className={`${inputClass} resize-none`}
                        rows={4}
                        placeholder="Tell us about your brand, target audience, and what growth looks like for you..."
                        value={form.message}
                        onChange={(e) => set("message", e.target.value)}
                      />
                    </div>
                    {error && <p className="text-xs text-red-400">{error}</p>}
                    <div className="flex gap-3 pt-2">
                      <button onClick={() => setStep(2)} className="flex-1 py-3.5 rounded-xl font-semibold border border-[var(--glass-border)] text-foreground/60 hover:border-[var(--brand-primary)] transition-colors">
                        Back
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={submitting || !form.timeline}
                        className="flex-1 py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(124,58,237,0.35)] disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{ background: "var(--gradient-hero)" }}
                      >
                        {submitting ? <Loader2 size={16} className="animate-spin" /> : null}
                        {submitting ? "Submitting..." : "Request Growth Plan"}
                      </button>
                    </div>
                    <p className="text-xs text-center text-foreground/40">
                      We review applications within 24–48 hours.
                    </p>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ DIRECT CONTACT ══════════════════════════ */}
      <section className="relative py-20 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div className="container-shell relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3">Direct Channels</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-foreground">Prefer Direct Communication?</motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {[
              { Icon: Mail, label: "Email", value: "hello@zeropower.com", href: "mailto:hello@zeropower.com" },
              { Icon: Phone, label: "Phone", value: "+251 (000) 000-0000", href: "tel:+251000000000" },
              { Icon: MapPin, label: "Office", value: "Addis Ababa, Ethiopia", href: "#" },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center gap-3 rounded-2xl p-6 text-center group"
                style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", backdropFilter: "blur(12px)", boxShadow: "var(--shadow-card)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ background: "color-mix(in srgb, var(--brand-primary) 14%, transparent)", border: "1px solid color-mix(in srgb, var(--brand-primary) 28%, transparent)" }}
                >
                  <item.Icon size={20} className="text-[var(--brand-primary)]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-foreground">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ SOCIAL PROOF ════════════════════════════ */}
      <section className="relative py-20 bg-background overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[130px] opacity-[0.08] bg-[var(--brand-primary)]" />
        <div className="container-shell relative z-10 max-w-4xl mx-auto">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Brands That Trusted Our Strategy
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { stat: "+320%", label: "Revenue Increase" },
              { stat: "5.4x", label: "Return On Ad Spend" },
              { stat: "2.5M", label: "Total Audience Reached" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl p-6 text-center"
                style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", backdropFilter: "blur(12px)", boxShadow: "var(--shadow-card)" }}
              >
                <p className="text-3xl font-extrabold bg-clip-text text-transparent mb-1" style={{ backgroundImage: "var(--gradient-hero)" }}>{item.stat}</p>
                <p className="text-sm text-foreground/60">{item.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl p-8 text-center"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", backdropFilter: "blur(16px)", boxShadow: "var(--shadow-card)" }}
          >
            <p className="text-foreground/80 text-lg italic leading-relaxed mb-4">
              &ldquo;Their strategy generated a 4.8x ROI within 60 days. We had never seen results like this from any previous agency.&rdquo;
            </p>
            <p className="text-sm font-semibold text-[var(--brand-primary)]">— Marketing Director, E-commerce Brand</p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ FAQ ═════════════════════════════════════ */}
      <section className="relative py-20 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div className="container-shell relative z-10 max-w-2xl mx-auto">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3">Have Questions?</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-foreground">Frequently Asked Questions</motion.h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
            {[
              { q: "Is the consultation free?", a: "Yes. Our strategy session is completely complimentary. We believe in demonstrating value before asking for any investment." },
              { q: "What happens after I apply?", a: "Our team reviews your brand, goals, and budget. We then schedule a discovery call to understand your business in depth and present a tailored growth strategy." },
              { q: "Do you work internationally?", a: "Yes. We manage global influencer campaigns across multiple regions and have creator networks in North America, MENA, Southeast Asia, and Africa." },
              { q: "Is there a minimum budget?", a: "We typically work with brands investing Br 2,500+ per campaign to ensure we can deliver meaningful, measurable results." },
            ].map((faq, i) => (
              <motion.div key={i} variants={fadeUp}>
                <FAQItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ FINAL CTA ═══════════════════════════════ */}
      <section className="relative py-28 overflow-hidden bg-background">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[450px] rounded-full blur-[160px] opacity-[0.15] bg-[var(--brand-primary)]" />
        </div>
        <div className="container-shell relative z-10 text-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-2xl mx-auto space-y-6">
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)]">
              Serious About Growth?
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight">
              Let's Build a Strategy That Turns{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-hero)" }}>
                Influence Into Revenue
              </span>
            </motion.h2>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_4px_rgba(124,58,237,0.45)]"
                style={{ background: "var(--gradient-hero)" }}
              >
                Apply Now <ArrowRight size={16} />
              </a>
              <a
                href="mailto:hello@zeropower.com"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold border border-[var(--brand-primary)] text-[var(--brand-primary)] transition-all duration-300 hover:bg-[var(--surface)]"
              >
                Book Call Directly
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
