"use client";

import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, TrendingUp, LucideIcon } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery & Research",
    description:
      "We dive deep into your business, market, and competitors to understand your unique position and identify growth opportunities.",
    icon: Search,
  },
  {
    number: "02",
    title: "Strategy Development",
    description:
      "Based on our research, we craft a comprehensive digital marketing strategy tailored to your goals, budget, and timeline.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Creative Execution",
    description:
      "Our team brings the strategy to life with compelling content, stunning designs, and precision-targeted campaigns.",
    icon: Rocket,
  },
  {
    number: "04",
    title: "Launch & Optimize",
    description:
      "We launch campaigns, monitor performance in real-time, and continuously optimize for maximum ROI and growth.",
    icon: TrendingUp,
  },
];

interface StepCardProps {
  step: {
    number: string;
    title: string;
    description: string;
    icon: LucideIcon;
  };
  index: number;
}

function StepCard({ step, index }: StepCardProps) {
  const isEven = index % 2 === 1;
  const Icon = step.icon;

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: isEven ? 60 : -60,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
        staggerChildren: 0.1,
      },
    },
  };

  const nodeVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" as const, delay: 0.2 },
    },
  };

  return (
    <div className="relative flex items-center w-full">
      {/* Desktop zigzag layout */}
      <div className="hidden md:flex w-full items-center gap-0">
        {/* Left side content */}
        <div className="flex-1 flex justify-end pr-10">
          {!isEven && (
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-sm w-full"
            >
              <CardContent step={step} Icon={Icon} />
            </motion.div>
          )}
        </div>

        {/* Center node */}
        <motion.div
          variants={nodeVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative z-10 flex-shrink-0"
        >
          <div className="relative w-14 h-14 group">
            {/* Gradient border via ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] p-[2px] group-hover:shadow-[0_0_20px_var(--brand-glow)] transition-shadow duration-300">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                <span className="text-sm font-bold bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
                  {step.number}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right side content */}
        <div className="flex-1 flex justify-start pl-10">
          {isEven && (
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-sm w-full"
            >
              <CardContent step={step} Icon={Icon} />
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile layout */}
      <div className="flex md:hidden w-full items-start gap-6">
        {/* Left timeline node */}
        <motion.div
          variants={nodeVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative z-10 flex-shrink-0 mt-1"
        >
          <div className="relative w-12 h-12 group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] p-[2px] group-hover:shadow-[0_0_20px_var(--brand-glow)] transition-shadow duration-300">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                <span className="text-xs font-bold bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
                  {step.number}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex-1"
        >
          <CardContent step={step} Icon={Icon} />
        </motion.div>
      </div>
    </div>
  );
}

function CardContent({
  step,
  Icon,
}: {
  step: { title: string; description: string };
  Icon: LucideIcon;
}) {
  return (
    <div className="relative rounded-2xl border border-[var(--surface-border)] bg-white/[0.03] backdrop-blur-sm p-6 hover:border-[var(--brand-primary)] transition-all duration-300 hover:bg-white/[0.05] group">
      {/* Subtle inner glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[color-mix(in_srgb,var(--brand-primary)_12%,transparent)] to-[color-mix(in_srgb,var(--brand-accent)_8%,transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Icon circle */}
      <div className="mb-4 w-11 h-11 rounded-xl bg-gradient-to-br from-[color-mix(in_srgb,var(--brand-primary)_20%,transparent)] to-[color-mix(in_srgb,var(--brand-accent)_18%,transparent)] border border-[var(--surface-border)] flex items-center justify-center">
        <Icon className="w-5 h-5 text-[var(--brand-primary)]" />
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
    </div>
  );
}

export function Process() {
  return (
    <section className="section-shell relative overflow-hidden bg-background">
      {/* Background orb */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[color-mix(in_srgb,var(--brand-primary)_12%,transparent)] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="text-center mb-20"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-4 py-1.5 mb-6">
            <span className="text-xs font-semibold tracking-widest text-[var(--brand-primary)] uppercase">
              How We Work
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
              Proven Process
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A systematic approach to delivering exceptional results for every client.
          </p>
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical timeline line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] z-0">
            <div className="h-full w-full bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-primary)] to-[var(--brand-accent)] opacity-40" />
          </div>

          {/* Vertical timeline line — mobile only (left aligned) */}
          <div className="block md:hidden absolute left-[23px] top-0 bottom-0 w-[2px] z-0">
            <div className="h-full w-full bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-primary)] to-[var(--brand-accent)] opacity-30" />
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-12 md:gap-16">
            {steps.map((step, index) => (
              <StepCard key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
