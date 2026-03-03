"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import {
  Search,
  BarChart3,
  PenLine,
  CheckCircle2,
  Megaphone,
  LineChart,
  ArrowRight,
  ChevronRight,
  Zap,
  Globe,
  ShieldCheck,
} from "lucide-react";

/* ─── Variants ───────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

/* ─── Data ────────────────────────────────────────────────────────────── */
const coreServices = [
  {
    Icon: Search,
    number: "01",
    title: "Influencer Research & Matching",
    what: "We identify creators who genuinely align with your brand voice, audience, and growth objectives.",
    delivers: [
      "Audience demographic analysis",
      "Engagement authenticity review",
      "Competitor benchmarking",
      "Brand-fit evaluation",
      "Shortlisted influencer proposals",
    ],
    accent: "var(--brand-primary)",
  },
  {
    Icon: BarChart3,
    number: "02",
    title: "Campaign Strategy & Planning",
    what: "We develop a structured influencer strategy tightly aligned with your business growth objectives.",
    delivers: [
      "Campaign objective definition",
      "KPI & performance benchmarks",
      "Creative direction briefs",
      "Platform selection strategy",
      "Budget allocation planning",
    ],
    accent: "var(--brand-accent)",
  },
  {
    Icon: PenLine,
    number: "03",
    title: "Content Creation & Creative Direction",
    what: "High-quality storytelling designed to resonate with modern audiences and drive measurable action.",
    delivers: [
      "Creative campaign concepts",
      "Video & photo production guidance",
      "Script & content briefs",
      "Brand messaging alignment",
      "Visual consistency oversight",
    ],
    accent: "var(--brand-primary)",
  },
];

const scalingServices = [
  {
    Icon: CheckCircle2,
    number: "04",
    title: "Campaign Management & Execution",
    what: "Full operational management from briefing to delivery — so you can focus on your business.",
    delivers: [
      "Influencer communication",
      "Contract & deliverable management",
      "Posting schedule coordination",
      "Quality control review",
      "Live campaign monitoring",
    ],
    accent: "var(--brand-accent)",
  },
  {
    Icon: Megaphone,
    number: "05",
    title: "Paid Media Amplification",
    what: "We scale influencer content through paid advertising to maximize reach and conversions.",
    delivers: [
      "Ad account setup & structure",
      "Content boosting strategy",
      "Audience retargeting",
      "Conversion optimization",
      "A/B testing framework",
    ],
    accent: "var(--brand-primary)",
  },
  {
    Icon: LineChart,
    number: "06",
    title: "Performance Analytics & Reporting",
    what: "Transparent, data-rich reporting with actionable insights that drive continuous improvement.",
    delivers: [
      "Engagement & reach analytics",
      "Conversion tracking",
      "ROI analysis",
      "Campaign performance dashboard",
      "Growth recommendations",
    ],
    accent: "var(--brand-accent)",
  },
];

const industries = [
  { label: "E-commerce & Retail", Icon: Globe },
  { label: "Technology & SaaS", Icon: Zap },
  { label: "Finance & FinTech", Icon: ShieldCheck },
  { label: "Beauty & Lifestyle", Icon: Globe },
  { label: "Real Estate", Icon: Globe },
  { label: "Hospitality & Travel", Icon: Globe },
];

const packages = [
  {
    name: "Growth Package",
    tag: "Starter",
    description: "For emerging brands launching their first influencer campaigns with focused goals.",
    features: ["Up to 5 creators", "Single platform focus", "Monthly reporting", "Email support"],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Performance Package",
    tag: "Most Popular",
    description: "For scaling brands seeking measurable ROI and consistent campaign performance.",
    features: ["Up to 20 creators", "Multi-platform strategy", "Real-time dashboard", "Dedicated manager"],
    cta: "Start Campaign",
    highlight: true,
  },
  {
    name: "Enterprise Partnership",
    tag: "Custom",
    description: "Long-term strategic influencer growth programs built for ambitious global brands.",
    features: ["Unlimited creators", "Full creative direction", "Custom analytics", "Priority support"],
    cta: "Request Proposal",
    highlight: false,
  },
];

const whyItWorks = [
  "Curated, vetted creator network",
  "Performance-first mindset on every campaign",
  "Creative storytelling that builds brand equity",
  "Transparent reporting with zero guesswork",
  "Scalable paid media integration",
  "Dedicated strategy team for each client",
];

/* ─── Page ────────────────────────────────────────────────────────────── */
export default function ServicesPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);

  return (
    <main className="overflow-hidden">
      {/* ═══════════════════════════════════ HERO ══════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-background"
      >
        {/* Parallax background orbs */}
        <motion.div style={{ y: bgY }} aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-[150px] opacity-[0.12] bg-[var(--brand-primary)]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[130px] opacity-[0.10] bg-[var(--brand-accent)]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full blur-[100px] opacity-[0.06] bg-[var(--brand-primary)]" />
        </motion.div>

        {/* Grid overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* Left */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-7"
            >
              <motion.div variants={fadeUp}>
                <span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border text-[var(--brand-primary)]"
                  style={{
                    background: "color-mix(in srgb, var(--brand-primary) 10%, transparent)",
                    borderColor: "color-mix(in srgb, var(--brand-primary) 35%, transparent)",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)] animate-pulse shadow-[0_0_8px_var(--brand-glow)]" />
                  Our Services
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-foreground"
              >
                Strategic Influence.{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "var(--gradient-hero)" }}
                >
                  Measurable Growth.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg text-foreground/60 max-w-lg leading-relaxed"
              >
                We design and execute performance-driven influencer campaigns that
                connect brands with the right audiences and deliver real business outcomes.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_4px_rgba(124,58,237,0.45)]"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  Book a Strategy Call <ArrowRight size={16} />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold border border-[var(--brand-primary)] text-[var(--brand-primary)] transition-all duration-300 hover:bg-[var(--surface)]"
                >
                  View Pricing
                </Link>
              </motion.div>
            </motion.div>

            {/* Right — Service count visual */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative hidden lg:flex items-center justify-center min-h-[420px]"
            >
              <div
                aria-hidden
                className="absolute inset-0 m-auto w-4/5 h-4/5 rounded-full blur-[90px] opacity-20"
                style={{
                  background: "radial-gradient(circle, var(--brand-primary) 0%, var(--brand-accent) 100%)",
                }}
              />

              {/* Rotating rings */}
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-80 h-80 rounded-full border border-dashed border-[var(--brand-primary)] opacity-20"
              />
              <motion.div
                aria-hidden
                animate={{ rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="absolute w-56 h-56 rounded-full border border-dashed border-[var(--brand-accent)] opacity-15"
              />

              {/* Center stat */}
              <div
                className="relative z-10 rounded-2xl p-8 text-center"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "var(--glass-shadow)",
                }}
              >
                <p
                  className="text-5xl font-extrabold bg-clip-text text-transparent mb-2"
                  style={{ backgroundImage: "var(--gradient-hero)" }}
                >
                  6
                </p>
                <p className="text-sm text-foreground/60">Core Services</p>
                <div className="mt-4 flex flex-col gap-2">
                  {["Research", "Strategy", "Creative", "Execution", "Paid Media", "Analytics"].map((s) => (
                    <div
                      key={s}
                      className="flex items-center gap-2 text-xs text-foreground/70 text-left"
                    >
                      <ChevronRight size={12} className="text-[var(--brand-primary)]" />
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 right-8 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                style={{ background: "var(--gradient-hero)", boxShadow: "0 0 18px rgba(124,58,237,0.4)" }}
              >
                End-to-End
              </motion.div>
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-8 left-8 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--brand-accent)]"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(10px)",
                }}
              >
                Performance-First
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ OVERVIEW LABEL ══════════════════════════ */}
      <section className="py-10 bg-background">
        <div className="container-shell">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3"
            >
              What We Do
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground"
            >
              End-to-End Influencer Marketing Solutions
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl mx-auto text-foreground/60 text-lg leading-relaxed"
            >
              From influencer discovery to performance optimization, we manage the
              full campaign lifecycle with precision, creativity, and data-backed execution.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ CORE SERVICES ═══════════════════════════ */}
      <section className="py-6 bg-background">
        <div className="container-shell space-y-8">
          {coreServices.map((svc, i) => (
            <motion.div
              key={svc.number}
              variants={i % 2 === 0 ? fadeLeft : fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
                i % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
              style={{ direction: i % 2 !== 0 ? "rtl" : "ltr" }}
            >
              {/* Text block */}
              <div style={{ direction: "ltr" }} className="space-y-5">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.2em]"
                  style={{ color: svc.accent }}
                >
                  {svc.number}
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground leading-tight">
                  {svc.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed">{svc.what}</p>
                <ul className="space-y-2.5">
                  {svc.delivers.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 size={15} style={{ color: svc.accent }} className="flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual card */}
              <div style={{ direction: "ltr" }}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl p-8 overflow-hidden group"
                  style={{
                    background: "var(--glass-bg)",
                    border: "1px solid var(--glass-border)",
                    backdropFilter: "blur(16px)",
                    boxShadow: "var(--shadow-card)",
                  }}
                >
                  {/* Top accent bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                    style={{ background: `linear-gradient(90deg, ${svc.accent}, transparent)` }}
                  />
                  {/* Glow blob */}
                  <div
                    aria-hidden
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                    style={{ background: svc.accent }}
                  />

                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                    style={{
                      background: `color-mix(in srgb, ${svc.accent} 14%, transparent)`,
                      border: `1px solid color-mix(in srgb, ${svc.accent} 28%, transparent)`,
                    }}
                  >
                    <svc.Icon size={26} style={{ color: svc.accent }} />
                  </div>

                  <p className="text-lg font-bold text-foreground mb-2">{svc.title}</p>
                  <p className="text-sm text-foreground/60 leading-relaxed">{svc.what}</p>

                  <div className="mt-5 pt-5 border-t border-[var(--glass-border)]">
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-3"
                      style={{ color: svc.accent }}
                    >
                      Deliverables
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {svc.delivers.map((d) => (
                        <span
                          key={d}
                          className="px-2.5 py-1 rounded-full text-xs font-medium text-foreground/70"
                          style={{
                            background: `color-mix(in srgb, ${svc.accent} 8%, transparent)`,
                            border: `1px solid color-mix(in srgb, ${svc.accent} 20%, transparent)`,
                          }}
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════ SECTION DIVIDER ════════════════════════ */}
      <div className="relative h-24 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, transparent 0%, var(--surface) 100%)",
          }}
        />
      </div>

      {/* ═══════════════════════════════ SCALING SERVICES ════════════════════════ */}
      <section className="relative py-24 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-40 left-0 w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.10] bg-[var(--brand-primary)]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--brand-accent)]" />
        </div>

        <div className="container-shell relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3"
            >
              Scale & Optimize
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground"
            >
              Performance & Scaling Services
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl mx-auto text-foreground/60 leading-relaxed"
            >
              Once your campaign is live, we optimize, amplify, and report with uncompromising precision.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scalingServices.map((svc, i) => (
              <motion.div
                key={svc.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -8 }}
                className="relative rounded-2xl p-7 overflow-hidden group"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                {/* Top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{ background: `linear-gradient(90deg, ${svc.accent}, transparent)` }}
                />
                <div
                  aria-hidden
                  className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-500"
                  style={{ background: svc.accent }}
                />

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 mt-2"
                  style={{
                    background: `color-mix(in srgb, ${svc.accent} 14%, transparent)`,
                    border: `1px solid color-mix(in srgb, ${svc.accent} 28%, transparent)`,
                  }}
                >
                  <svc.Icon size={22} style={{ color: svc.accent }} />
                </div>

                <p
                  className="text-xs font-semibold uppercase tracking-[0.2em] mb-2"
                  style={{ color: svc.accent }}
                >
                  {svc.number}
                </p>
                <h3 className="text-xl font-bold text-foreground mb-3">{svc.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed mb-5">{svc.what}</p>

                <ul className="space-y-2">
                  {svc.delivers.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-foreground/70">
                      <ChevronRight size={13} style={{ color: svc.accent }} className="flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ WHY IT WORKS ════════════════════════════ */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-1/3 w-[400px] h-[400px] rounded-full blur-[130px] opacity-[0.08] bg-[var(--brand-primary)]"
        />

        <div className="container-shell relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-5"
            >
              <motion.p
                variants={fadeUp}
                className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)]"
              >
                Our Advantage
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-extrabold text-foreground"
              >
                Why Our Strategy Delivers Results
              </motion.h2>
              <motion.p variants={fadeUp} className="text-foreground/60 leading-relaxed">
                We combine creativity with data at every stage of the campaign
                lifecycle to ensure maximum impact and measurable ROI.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_4px_rgba(124,58,237,0.45)]"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  Start a Campaign <ArrowRight size={16} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {whyItWorks.map((item, i) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="flex items-start gap-3 rounded-xl p-4 group"
                  style={{
                    background: "var(--glass-bg)",
                    border: "1px solid var(--glass-border)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <CheckCircle2
                    size={16}
                    className="text-[var(--brand-primary)] mt-0.5 flex-shrink-0"
                  />
                  <p className="text-sm text-foreground/70 leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ INDUSTRIES ══════════════════════════════ */}
      <section className="relative py-24 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--brand-accent)]"
        />

        <div className="container-shell relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3"
            >
              Verticals
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-extrabold text-foreground"
            >
              Industries We Empower
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-xl mx-auto text-foreground/60 leading-relaxed"
            >
              No matter your sector, we connect you with the right digital voices
              to grow your brand.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map(({ label, Icon }, i) => (
              <motion.div
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="flex flex-col items-center gap-3 rounded-2xl p-5 text-center group"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{
                    background: "color-mix(in srgb, var(--brand-primary) 14%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--brand-primary) 28%, transparent)",
                  }}
                >
                  <Icon size={18} className="text-[var(--brand-primary)]" />
                </div>
                <p className="text-xs font-medium text-foreground/70">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ PACKAGES ════════════════════════════════ */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full blur-[140px] opacity-[0.08] bg-[var(--brand-primary)]" />
          <div className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--brand-accent)]" />
        </div>

        <div className="container-shell relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3"
            >
              Engagement Models
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-extrabold text-foreground"
            >
              Flexible Packages
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.13 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-2xl p-7 flex flex-col overflow-hidden ${
                  pkg.highlight ? "ring-1 ring-[var(--brand-primary)]" : ""
                }`}
                style={{
                  background: pkg.highlight
                    ? "color-mix(in srgb, var(--brand-primary) 8%, var(--glass-bg))"
                    : "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(16px)",
                  boxShadow: pkg.highlight ? "var(--glow-violet), var(--shadow-card)" : "var(--shadow-card)",
                }}
              >
                {/* Top bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{ background: "var(--gradient-hero)" }}
                />

                {/* Tag */}
                <div className="mt-2 mb-4">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: pkg.highlight
                        ? "var(--gradient-hero)"
                        : "color-mix(in srgb, var(--brand-primary) 14%, transparent)",
                      color: pkg.highlight ? "#fff" : "var(--brand-primary)",
                    }}
                  >
                    {pkg.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">{pkg.name}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed mb-5">{pkg.description}</p>

                <ul className="space-y-2.5 flex-1 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground/70">
                      <CheckCircle2 size={14} className="text-[var(--brand-primary)] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                    pkg.highlight
                      ? "text-white hover:scale-105 hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                      : "border border-[var(--brand-primary)] text-[var(--brand-primary)] hover:bg-[var(--surface)]"
                  }`}
                  style={pkg.highlight ? { background: "var(--gradient-hero)" } : {}}
                >
                  {pkg.cta} <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ FINAL CTA ════════════════════════════════ */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "var(--surface)" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[150px] opacity-[0.14] bg-[var(--brand-primary)]" />
        </div>

        <div className="container-shell relative z-10 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)]"
            >
              Ready to Scale?
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight"
            >
              Let's Build a Campaign That{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                Performs
              </span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-foreground/60 text-lg leading-relaxed"
            >
              Whether you're a growing brand or an established enterprise, we have
              the strategy and expertise to deliver measurable growth.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap justify-center gap-4 pt-2"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_4px_rgba(124,58,237,0.45)]"
                style={{ background: "var(--gradient-hero)" }}
              >
                Book Strategy Call <ArrowRight size={16} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold border border-[var(--brand-primary)] text-[var(--brand-primary)] transition-all duration-300 hover:bg-[var(--surface)]"
              >
                About Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
