"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Users,
  BarChart3,
  Shield,
  Star,
} from "lucide-react";

/* ─── Variants ───────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const cardStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

/* ─── Data ────────────────────────────────────────────────────────────── */
const plans = [
  {
    name: "Elite Domination Program",
    tag: "High-Performance Anchor",
    price: "Br 18,000",
    priceTo: "– Br 25,000",
    unit: "/ 90-Day Partnership",
    description: "For brands serious about market leadership and sustained growth at scale.",
    note: "Only available for 3 brands per quarter.",
    scarcity: true,
    popular: false,
    features: [
      "15–25 Influencers (Multi-Tier Strategy)",
      "Full Funnel Campaign Architecture",
      "Paid Media Scaling",
      "Advanced Retargeting Systems",
      "Dedicated Growth Strategist",
      "Weekly Optimization Reports",
      "Creative Production Oversight",
      "90-Day Growth Partnership",
    ],
    cta: "Apply For Elite Program",
  },
  {
    name: "Performance Accelerator",
    tag: "Most Popular",
    price: "Br 6,800",
    priceTo: "",
    unit: "/ 60-Day Campaign",
    description: "For brands ready to scale with measurable ROI and structured influence strategy.",
    note: "Designed to generate 3–5x ROI.",
    scarcity: false,
    popular: true,
    features: [
      "8–12 Influencers (Mixed Tiers)",
      "Campaign Strategy & Execution",
      "Paid Media Boost",
      "Conversion Tracking",
      "Performance Dashboard",
      "60-Day Campaign Duration",
    ],
    cta: "Start Performance Campaign",
  },
  {
    name: "Growth Foundation",
    tag: "Strategic Entry",
    price: "Starting at Br 2,900",
    priceTo: "",
    unit: "/ 30-Day Campaign",
    description: "For brands entering influencer marketing with a strategic, structured foundation.",
    note: "",
    scarcity: false,
    popular: false,
    features: [
      "3–5 Micro Influencers",
      "Campaign Setup & Strategy",
      "Creative Direction",
      "Performance Summary Report",
      "30-Day Campaign Duration",
    ],
    cta: "Launch Starter Campaign",
  },
];

const justifications = [
  "Vetted, performance-proven influencer network",
  "Dedicated strategy team for every client",
  "Paid media integration at no extra complexity",
  "Continuous performance optimization",
  "Full data transparency — no black boxes",
];

const trustPoints = [
  "Clear KPIs defined before campaign launch",
  "Documented deliverables and milestones",
  "Transparent, real-time reporting dashboard",
  "Structured execution protocol",
];

/* ─── FAQ Item ────────────────────────────────────────────────────────── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
        backdropFilter: "blur(12px)",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <p className="font-semibold text-foreground">{q}</p>
        {open ? (
          <ChevronUp size={18} className="text-[var(--brand-primary)] flex-shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-foreground/40 flex-shrink-0" />
        )}
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-5 text-foreground/60 leading-relaxed text-sm">{a}</p>
      </motion.div>
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────── */
export default function PricingPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);

  return (
    <main className="overflow-hidden">
      {/* ═══════════════════════════════════ HERO ══════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-[75vh] flex items-center pt-28 pb-20 overflow-hidden bg-background"
      >
        <motion.div style={{ y: bgY }} aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[150px] opacity-[0.14] bg-[var(--brand-primary)]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[350px] rounded-full blur-[130px] opacity-[0.08] bg-[var(--brand-accent)]" />
          <div className="absolute top-1/3 right-0 w-[350px] h-[350px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--brand-primary)]" />
        </motion.div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 container-shell text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-6"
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
                Investment & Partnership
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-foreground"
            >
              Growth Is An{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                Investment
              </span>
              {" "}— Not An Expense
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-base sm:text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed"
            >
              We don't sell influencer campaigns.{" "}
              <span className="text-foreground/80 font-medium">
                We build revenue-generating growth systems powered by strategic influence.
              </span>
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_4px_rgba(124,58,237,0.45)]"
                style={{ background: "var(--gradient-hero)" }}
              >
                Schedule Strategy Call <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ VALUE REFRAMING ═════════════════════════ */}
      <section className="relative py-24 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 w-[350px] h-[350px] rounded-full blur-[130px] opacity-[0.08] bg-[var(--brand-accent)]"
        />
        <div className="container-shell relative z-10 max-w-4xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)]"
            >
              Before You See Numbers
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight"
            >
              What Is A High-Performing{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                Campaign Worth To You?
              </span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="rounded-2xl p-8 text-left max-w-2xl mx-auto"
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                backdropFilter: "blur(16px)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <p className="text-foreground/70 mb-4 leading-relaxed">
                If one campaign generates:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Br 50,000 in direct revenue",
                  "Long-term brand visibility and recall",
                  "Recurring customer acquisition",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-[var(--brand-primary)] flex-shrink-0" />
                    <span className="text-foreground/80 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div
                className="rounded-xl p-4"
                style={{
                  background: "color-mix(in srgb, var(--brand-primary) 8%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--brand-primary) 20%, transparent)",
                }}
              >
                <p className="text-foreground/60 text-sm leading-relaxed">
                  The question isn't{" "}
                  <span className="line-through opacity-60">&ldquo;How much does it cost?&rdquo;</span>
                  <br />
                  It's{" "}
                  <span className="text-[var(--brand-primary)] font-semibold">
                    &ldquo;What return can it generate?&rdquo;
                  </span>
                </p>
              </div>
              <p className="mt-4 text-sm text-foreground/50 italic">
                We price based on impact — not deliverables alone.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ PRICING CARDS ═══════════════════════════ */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full blur-[150px] opacity-[0.10] bg-[var(--brand-primary)]" />
        </div>

        <div className="container-shell relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3"
            >
              Our Investment Tiers
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground"
            >
              Choose Your Growth Plan
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl mx-auto text-foreground/60 leading-relaxed"
            >
              Each engagement is structured for maximum performance, measurable ROI,
              and long-term brand authority.
            </motion.p>
          </motion.div>

          <motion.div
            variants={cardStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto"
          >
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                variants={{
                  hidden: { opacity: 0, y: 48 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
                }}
                whileHover={plan.popular ? { scale: 1.04 } : { scale: 1.02 }}
                className={[
                  "relative flex flex-col rounded-2xl border p-8 transition-all duration-300",
                  plan.popular
                    ? "order-first md:order-none border-transparent -translate-y-2 md:-translate-y-4 shadow-xl"
                    : "border-[var(--surface-border)] bg-white/[0.03] backdrop-blur-sm hover:border-[var(--brand-primary)] hover:shadow-xl",
                ].join(" ")}
                style={
                  plan.popular
                    ? {
                        background: "linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--background)) 100%)",
                        boxShadow: "0 18px 40px rgba(0,0,0,0.28)",
                      }
                    : undefined
                }
              >
                {/* Popular gradient border */}
                {plan.popular && (
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                      padding: "2px",
                      background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))",
                      WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />
                )}

                {/* Most Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <span className="whitespace-nowrap inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-white shadow-lg">
                      <Star size={10} fill="currentColor" /> Most Popular
                    </span>
                  </div>
                )}

                {/* Tag */}
                <div className="mb-4 mt-2">
                  <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: plan.popular ? "var(--brand-accent)" : "var(--brand-primary)" }}
                  >
                    {plan.tag}
                  </span>
                </div>

                {/* Name & description */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className={[
                      "text-4xl font-extrabold",
                      plan.popular
                        ? "bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent"
                        : "text-foreground",
                    ].join(" ")}
                  >
                    {plan.price}
                  </span>
                  {plan.priceTo && (
                    <span className="text-foreground/60 text-base ml-1">{plan.priceTo}</span>
                  )}
                  {plan.unit && (
                    <p className="text-muted-foreground text-xs mt-1">{plan.unit}</p>
                  )}
                </div>

                {/* Note / ROI claim */}
                {plan.note && (
                  <div
                    className="rounded-xl px-4 py-3 mb-5 text-xs leading-relaxed"
                    style={{
                      background: plan.scarcity
                        ? "color-mix(in srgb, var(--brand-accent) 8%, transparent)"
                        : "color-mix(in srgb, var(--brand-primary) 6%, transparent)",
                      border: plan.scarcity
                        ? "1px solid color-mix(in srgb, var(--brand-accent) 22%, transparent)"
                        : "1px solid color-mix(in srgb, var(--brand-primary) 14%, transparent)",
                      color: plan.scarcity ? "var(--brand-accent)" : "var(--brand-primary)",
                    }}
                  >
                    {plan.scarcity ? "⚡ " : "✦ "}
                    <span className="font-semibold">{plan.note}</span>
                  </div>
                )}

                {/* Features */}
                <ul className="flex-grow space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="shrink-0 w-4 h-4 mt-0.5 text-[var(--brand-primary)]" strokeWidth={2.5} />
                      <span className="text-muted-foreground text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                {plan.popular ? (
                  <Link
                    href="/contact"
                    className="w-full py-3.5 px-6 rounded-xl font-semibold text-white text-center bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] shadow-lg hover:shadow-[0_0_24px_var(--brand-glow)] transition-all duration-300 active:scale-95 block"
                  >
                    {plan.cta}
                  </Link>
                ) : (
                  <Link
                    href="/contact"
                    className="w-full py-3.5 px-6 rounded-xl font-semibold text-[var(--brand-primary)] border border-[var(--brand-primary)] hover:text-foreground hover:bg-[var(--surface)] transition-all duration-300 active:scale-95 text-center block"
                  >
                    {plan.cta}
                  </Link>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ SOCIAL PROOF ════════════════════════════ */}
      <section className="relative py-24 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full blur-[140px] opacity-[0.12] bg-[var(--brand-primary)]" />
        </div>
        <div className="container-shell relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-extrabold text-foreground leading-tight"
            >
              Our Clients Don't Ask &ldquo;How Much?&rdquo;
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                They Ask &ldquo;How Soon Can We Start?&rdquo;
              </span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
            {[
              { stat: "+320%", label: "Revenue Increase", Icon: TrendingUp },
              { stat: "2.5M", label: "Campaign Reach", Icon: Users },
              { stat: "5.4x", label: "Return On Ad Spend", Icon: BarChart3 },
            ].map((r, i) => (
              <motion.div
                key={r.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.13 }}
                whileHover={{ y: -6 }}
                className="relative rounded-2xl p-7 text-center overflow-hidden group"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{
                    background: "color-mix(in srgb, var(--brand-primary) 14%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--brand-primary) 28%, transparent)",
                  }}
                >
                  <r.Icon size={22} className="text-[var(--brand-primary)]" />
                </div>
                <p
                  className="text-4xl font-extrabold bg-clip-text text-transparent mb-2"
                  style={{ backgroundImage: "var(--gradient-hero)" }}
                >
                  {r.stat}
                </p>
                <p className="text-sm text-foreground/60">{r.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold border border-[var(--brand-primary)] text-[var(--brand-primary)] transition-all duration-300 hover:bg-[var(--surface)]"
            >
              See Real Results <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ PRICE JUSTIFICATION ═════════════════════ */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-1/3 w-[350px] h-[350px] rounded-full blur-[130px] opacity-[0.08] bg-[var(--brand-primary)]"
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
                Our Standard
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-extrabold text-foreground leading-snug"
              >
                Why Our Pricing Reflects{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "var(--gradient-hero)" }}
                >
                  Premium Results
                </span>
              </motion.h2>
              <motion.div
                variants={fadeUp}
                className="rounded-2xl p-5 mt-2"
                style={{
                  background: "color-mix(in srgb, var(--brand-primary) 6%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--brand-primary) 16%, transparent)",
                }}
              >
                <p className="text-foreground/70 text-sm italic">
                  We don't compete on price. We compete on results.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {justifications.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeRight}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-3 rounded-xl p-4"
                  style={{
                    background: "var(--glass-bg)",
                    border: "1px solid var(--glass-border)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <CheckCircle2 size={16} className="text-[var(--brand-primary)] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground/70">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ TRUST / RISK REVERSAL ═══════════════════ */}
      <section className="relative py-24 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 w-[400px] h-[400px] rounded-full blur-[140px] opacity-[0.08] bg-[var(--brand-accent)]"
        />
        <div className="container-shell relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {trustPoints.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeLeft}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-3 rounded-xl p-4"
                  style={{
                    background: "var(--glass-bg)",
                    border: "1px solid var(--glass-border)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <Shield size={16} className="text-[var(--brand-primary)] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground/70">{item}</p>
                </motion.div>
              ))}
              <motion.div
                variants={fadeLeft}
                className="rounded-xl p-4 mt-2"
                style={{
                  background: "color-mix(in srgb, var(--brand-accent) 8%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--brand-accent) 20%, transparent)",
                }}
              >
                <p className="text-xs text-[var(--brand-accent)] font-medium">
                  ✦ Performance bonus model available for select brands.
                </p>
              </motion.div>
            </motion.div>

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
                No Surprises
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-extrabold text-foreground"
              >
                Clarity. Transparency.{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "var(--gradient-hero)" }}
                >
                  No Surprises.
                </span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-foreground/60 leading-relaxed">
                Every engagement starts with absolute clarity. You know what
                you're investing, what you're getting, and how we measure success —
                before a single campaign is launched.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ FINAL CTA ═══════════════════════════════ */}
      <section className="relative py-28 overflow-hidden bg-background">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[450px] rounded-full blur-[160px] opacity-[0.15] bg-[var(--brand-primary)]" />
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
              Serious About Growth?
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight"
            >
              We Partner With Brands{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                Ready To Invest
              </span>{" "}
              In Scalable Influence
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-foreground/60 text-lg leading-relaxed"
            >
              Let's design a performance-driven influencer strategy tailored
              specifically to your brand and growth objectives.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row justify-center gap-4 pt-2"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_4px_rgba(124,58,237,0.45)]"
                style={{ background: "var(--gradient-hero)" }}
              >
                Book Strategy Consultation <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold border border-[var(--brand-primary)] text-[var(--brand-primary)] transition-all duration-300 hover:bg-[var(--surface)]"
              >
                Request Custom Plan
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
