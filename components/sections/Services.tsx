"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Search, Share2, FileText, BarChart3, Globe, Check } from "lucide-react";
import Image from "next/image";

const services = [
  {
    id: 1,
    number: "01",
    title: "Search Engine Optimization",
    description:
      "Dominate search rankings with data-driven SEO strategies. We optimize your digital presence for maximum visibility and organic growth.",
    icon: Search,
    features: ["Technical SEO Audits", "Content Strategy", "Link Building", "Local SEO"],
  },
  {
    id: 2,
    number: "02",
    title: "Social Media Marketing",
    description:
      "Build authentic connections and drive engagement across all social platforms with strategic content and community management.",
    icon: Share2,
    features: ["Content Creation", "Community Management", "Paid Social", "Analytics"],
  },
  {
    id: 3,
    number: "03",
    title: "Content Marketing",
    description:
      "Tell your brand story through compelling content that educates, engages, and converts your target audience.",
    icon: FileText,
    features: ["Blog Strategy", "Video Production", "Email Campaigns", "Copywriting"],
  },
  {
    id: 4,
    number: "04",
    title: "Performance Marketing",
    description:
      "Maximize ROI with precision-targeted advertising campaigns across Google, Meta, and programmatic channels.",
    icon: BarChart3,
    features: ["PPC Management", "Display Advertising", "Retargeting", "Conversion Optimization"],
  },
  {
    id: 5,
    number: "05",
    title: "Web Design & Development",
    description:
      "Create stunning, high-performance websites that convert visitors into customers with modern design and seamless UX.",
    icon: Globe,
    features: ["UI/UX Design", "Responsive Development", "E-commerce", "CMS Solutions"],
  },
];

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const activeIndexMotion = useTransform(scrollYProgress, (v) => {
    const index = Math.min(
      services.length - 1,
      Math.floor(v * services.length)
    );
    return index < 0 ? 0 : index;
  });

  useMotionValueEvent(activeIndexMotion, "change", (v) => {
    setActiveIndex(v);
  });

  const service = services[activeIndex];
  const Icon = service.icon;

  return (
    <>
      {/* ── Desktop scroll-driven version ── */}
      <div
        ref={sectionRef}
        className="relative hidden md:block"
        style={{ height: `${services.length * 100}vh` }}
      >
        {/* Sticky viewport */}
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
          {/* Section header */}
          <div className="flex flex-col items-center pt-12 md:pt-16 pb-6 md:pb-8 px-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--brand-primary)] text-sm font-medium mb-6">
              What We Do
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-center text-foreground">
              Services That{" "}
              <span className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
                Drive Results
              </span>
            </h2>
            <p className="mt-3 text-muted-foreground text-center max-w-xl">
              End-to-end digital marketing solutions crafted to grow your brand, attract the right audience, and convert them into loyal customers.
            </p>
          </div>

          {/* Service content */}
          <div className="flex-1 flex items-center px-6 lg:px-16 xl:px-24 max-w-7xl mx-auto w-full gap-8 pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex-1 flex flex-col gap-6"
              >
                {/* Big faded number */}
                <span
                  className="text-8xl lg:text-9xl font-black leading-none select-none"
                  style={{
                    background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-primary) 18%, transparent) 0%, color-mix(in srgb, var(--brand-accent) 12%, transparent) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {service.number}
                </span>

                <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent -mt-6">
                  {service.title}
                </h3>

                <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                  {service.description}
                </p>

                <ul className="grid grid-cols-2 gap-3">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-foreground/80">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[color-mix(in_srgb,var(--brand-primary)_16%,transparent)] text-[var(--brand-primary)] flex-shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Right visual */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`visual-${activeIndex}`}
                initial={{ opacity: 0, scale: 0.88, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.92, x: -40 }}
                transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-72 lg:w-96 flex-shrink-0 flex items-center justify-center relative"
              >
                {/* Glow backdrop */}
                <div className="absolute inset-0 rounded-3xl" style={{
                  background: "radial-gradient(ellipse at center, color-mix(in srgb, var(--brand-primary) 35%, transparent) 0%, color-mix(in srgb, var(--brand-accent) 16%, transparent) 60%, transparent 100%)",
                  filter: "blur(24px)",
                }} />

                {/* Card */}
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 rounded-2xl overflow-hidden border border-[var(--surface-border)] shadow-2xl"
                  style={{ width: 280, height: 280 }}
                >
                  <Image
                    src="/images/dummy-name.jpg"
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="280px"
                  />
                  {/* Icon overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[color-mix(in_srgb,var(--brand-primary)_52%,black)] to-[color-mix(in_srgb,var(--brand-accent)_38%,black)]">
                    <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                      <Icon size={56} className="text-white drop-shadow-lg" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 pb-8">
            {services.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === activeIndex ? 28 : 8,
                  height: 8,
                  background: i === activeIndex
                    ? "linear-gradient(90deg, var(--brand-primary), var(--brand-accent))"
                    : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Mobile stacked version ── */}
      <section className="md:hidden py-12 px-4">
        <div className="flex flex-col items-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--brand-primary)] text-sm font-medium mb-6">
            What We Do
          </span>
          <h2 className="text-3xl font-bold text-center text-foreground">
            Services That{" "}
            <span className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
              Drive Results
            </span>
          </h2>
          <p className="mt-3 text-muted-foreground text-center max-w-sm text-sm">
            End-to-end digital marketing solutions crafted to grow your brand and convert visitors into loyal customers.
          </p>
        </div>

        <div className="flex flex-col gap-8 max-w-md mx-auto">
          {services.map((svc, i) => {
            const SvcIcon = svc.icon;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="rounded-2xl border border-[var(--surface-border)] bg-gradient-to-br from-[color-mix(in_srgb,var(--brand-primary)_18%,transparent)] to-[color-mix(in_srgb,var(--brand-accent)_12%,transparent)] p-6"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-[color-mix(in_srgb,var(--brand-primary)_15%,transparent)] border border-[var(--surface-border)] flex-shrink-0">
                    <SvcIcon size={24} className="text-[var(--brand-primary)]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[var(--brand-primary)]/70 tracking-widest">{svc.number}</span>
                    <h3 className="text-lg font-bold text-foreground">{svc.title}</h3>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{svc.description}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-sm text-foreground/75">
                      <Check size={11} className="text-[var(--brand-primary)] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
