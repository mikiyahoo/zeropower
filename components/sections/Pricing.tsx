"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small businesses getting started with digital marketing.",
    price: "Br 999",
    period: "/month",
    features: [
      "SEO Audit & Strategy",
      "Social Media Management (2 platforms)",
      "Monthly Performance Report",
      "Email Support",
      "Basic Content Creation",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing businesses ready to scale their digital presence.",
    price: "Br 2,499",
    period: "/month",
    features: [
      "Everything in Starter",
      "Advanced SEO & Content Strategy",
      "Social Media Management (4 platforms)",
      "PPC Campaign Management",
      "Weekly Performance Reports",
      "Dedicated Account Manager",
      "A/B Testing & Optimization",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Full-service solution for established brands demanding excellence.",
    price: "Custom",
    period: "",
    features: [
      "Everything in Professional",
      "Full-Stack Marketing Strategy",
      "Unlimited Platform Management",
      "Custom Analytics Dashboard",
      "Priority 24/7 Support",
      "Quarterly Strategy Reviews",
      "Dedicated Marketing Team",
      "Custom Integrations",
    ],
    cta: "Contact Us",
    popular: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Pricing() {
  return (
    <section className="section-shell relative overflow-hidden bg-background">
      {/* Background glow blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[color-mix(in_srgb,var(--brand-primary)_16%,transparent)] blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[color-mix(in_srgb,var(--brand-accent)_14%,transparent)] blur-[100px]" />
      </div>

      <div className="relative z-10 container-shell">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest uppercase rounded-full border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--brand-primary)]">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Simple,{" "}
            <span className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
              Transparent
            </span>{" "}
            Pricing
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Choose the plan that fits your business. No hidden fees, no surprises.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover={
                plan.popular
                  ? { scale: 1.04 }
                  : { scale: 1.02 }
              }
              className={[
                "relative flex flex-col rounded-2xl border p-8 transition-all duration-300",
                plan.popular
                          ? "order-first md:order-none border-transparent bg-gradient-to-b -translate-y-2 md:-translate-y-4 shadow-xl"
                  : "border-[var(--surface-border)] bg-white/[0.03] backdrop-blur-sm hover:border-[var(--brand-primary)] hover:shadow-xl",
              ].join(" ")}
              style={
                plan.popular
                  ? {
                      background: "linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--background)) 100%)",
                      backgroundClip: "padding-box",
                      boxShadow: "0 18px 40px rgba(0,0,0,0.28)",
                    }
                  : undefined
              }
            >
              {/* Popular gradient border overlay */}
              {plan.popular && (
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    padding: "2px",
                    background:
                      "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))",
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
              )}

              {/* Most Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-block px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-white shadow-lg">
                    ★ Most Popular
                  </span>
                </div>
              )}

              {/* Plan name & description */}
              <div className="mb-6">
                <h3
                  className={[
                    "text-xl font-bold mb-2",
                    "text-foreground",
                  ].join(" ")}
                >
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <span
                  className={[
                    "text-5xl font-extrabold",
                    plan.popular
                      ? "bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent"
                      : "text-foreground",
                  ].join(" ")}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-muted-foreground text-base ml-1">
                    {plan.period}
                  </span>
                )}
              </div>

              {/* Feature list — flex-grow so all cards equalise */}
              <ul className="flex-grow space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className="shrink-0 w-4 h-4 mt-0.5 text-[var(--brand-primary)]"
                      strokeWidth={2.5}
                    />
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.popular ? (
                <button className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] shadow-lg hover:shadow-[0_0_20px_var(--brand-glow)] transition-all duration-300 active:scale-95">
                  {plan.cta}
                </button>
              ) : (
                <button className="w-full py-3 px-6 rounded-xl font-semibold text-[var(--brand-primary)] border border-[var(--brand-primary)] hover:border-[var(--brand-primary)] hover:text-foreground hover:bg-[var(--surface)] transition-all duration-300 active:scale-95">
                  {plan.cta}
                </button>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
