"use client";

import { motion } from "framer-motion";
import { useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const leftItemVariants = {
  hidden: { x: -30, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const rightVariants = {
  hidden: { x: 30, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const floatAnimation = {
  y: [0, -16, 0],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export function Hero() {
  const { scrollY } = useScroll();
  const imageParallaxY = useTransform(scrollY, [0, 500], [0, -24]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background pt-24 pb-12 md:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.12] blur-[120px] bg-[var(--brand-primary)]" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full opacity-[0.10] blur-[120px] bg-[var(--brand-accent)]" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full opacity-[0.07] blur-[100px]"
          style={{ background: "var(--brand-primary)" }}
        />
      </div>

      <div className="relative z-10 container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="flex flex-col gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={leftItemVariants}>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border text-[var(--brand-primary)]"
                style={{
                  background: "color-mix(in srgb, var(--brand-primary) 10%, transparent)",
                  borderColor: "color-mix(in srgb, var(--brand-primary) 35%, transparent)",
                }}
              >
                <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)] shadow-[0_0_10px_var(--brand-glow)] animate-pulse" />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)] shadow-[0_0_10px_var(--brand-glow-cyan)] animate-pulse"
                    style={{ animationDelay: "140ms" }}
                  />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)] shadow-[0_0_10px_var(--brand-glow)] animate-pulse"
                    style={{ animationDelay: "280ms" }}
                  />
                </span>
                Performance-Driven Marketing
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-foreground"
              variants={leftItemVariants}
            >
              Transform Your{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "var(--gradient-hero)",
                }}
              >
                Digital Presence
              </span>{" "}
              Into Revenue
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg text-foreground/60 max-w-lg leading-relaxed"
              variants={leftItemVariants}
            >
              We craft data-driven marketing strategies that deliver measurable
              results. From SEO to social media, we help brands grow with
              precision and purpose.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 items-center"
              variants={leftItemVariants}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_4px_rgba(124,58,237,0.45)]"
                style={{
                  background: "var(--gradient-hero)",
                }}
              >
                Get Started
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold border bg-transparent transition-all duration-300 hover:text-white border-[var(--brand-primary)] text-[var(--brand-primary)] hover:bg-[var(--surface)]"
              >
                Our Services
              </Link>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-6 pt-2"
              variants={leftItemVariants}
            >
              {[
                { value: "500+", label: "Clients" },
                { value: "98%", label: "Satisfaction" },
                { value: "10+", label: "Years" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-xs text-foreground/50 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="relative flex items-center justify-center"
            variants={rightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 m-auto w-3/4 h-3/4 rounded-full blur-[80px] opacity-30"
              style={{
                background: "radial-gradient(circle, var(--brand-primary) 0%, var(--brand-accent) 100%)",
              }}
            />

            <motion.div
              animate={floatAnimation}
              style={{ y: imageParallaxY }}
              className="relative z-10 w-full max-w-lg"
            >
              <Image
                src="/images/zeropower-hero-image.png"
                alt="ZeroPower Hero"
                width={600}
                height={600}
                priority
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
