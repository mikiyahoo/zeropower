"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import {
  Target,
  Eye,
  Lightbulb,
  Shield,
  TrendingUp,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

/* ─── Animation Variants ─────────────────────────────────────────────── */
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

/* ─── Data ────────────────────────────────────────────────────────────── */
const milestones = [
  {
    year: "2019",
    title: "Founded",
    description: "ZeroPower was born from a simple conviction: influence marketing deserved a performance-first approach.",
  },
  {
    year: "2020",
    title: "First 50 Campaigns",
    description: "Scaled our creator network and delivered 50+ campaigns across e-commerce, beauty, and tech verticals.",
  },
  {
    year: "2021",
    title: "Data Infrastructure",
    description: "Built proprietary analytics pipelines giving clients real-time campaign performance dashboards.",
  },
  {
    year: "2022",
    title: "Global Expansion",
    description: "Extended reach to 15+ countries and onboarded brands from North America, MENA, and Southeast Asia.",
  },
  {
    year: "2023",
    title: "120+ Partners",
    description: "Curated a vetted network of 120+ creators spanning every niche and platform.",
  },
  {
    year: "2024",
    title: "4M+ Audience Reach",
    description: "Surpassed 4 million cumulative audience reach with a 98% client satisfaction rating.",
  },
];

const stats = [
  { value: "4M+", label: "Audience Reach" },
  { value: "120+", label: "Creator Partners" },
  { value: "25+", label: "Active Campaigns" },
  { value: "98%", label: "Client Satisfaction" },
];

const principles = [
  {
    Icon: Shield,
    title: "Integrity",
    description: "Transparent communication and honest reporting at every stage.",
  },
  {
    Icon: Lightbulb,
    title: "Creativity",
    description: "Storytelling that captures attention and builds genuine connection.",
  },
  {
    Icon: TrendingUp,
    title: "Accountability",
    description: "We own every KPI and deliver results that move the needle.",
  },
  {
    Icon: Target,
    title: "Innovation",
    description: "Continuously adapting strategy to the evolving digital landscape.",
  },
];

const whyUs = [
  {
    number: "01",
    title: "Strategy First",
    text: "We don't chase trends. We build structured growth systems tailored to your brand.",
  },
  {
    number: "02",
    title: "Performance Focused",
    text: "Every campaign has measurable KPIs, clear ROI tracking, and full attribution.",
  },
  {
    number: "03",
    title: "Curated Creator Network",
    text: "We work exclusively with vetted influencers aligned with your brand identity.",
  },
  {
    number: "04",
    title: "Long-Term Partnerships",
    text: "We build lasting brand equity, not just short-term traffic spikes.",
  },
];

/* ─── Page ────────────────────────────────────────────────────────────── */
export default function AboutPage() {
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
        {/* Background orbs */}
        <motion.div
          style={{ y: bgY }}
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[140px] opacity-[0.13] bg-[var(--brand-primary)]" />
          <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.10] bg-[var(--brand-accent)]" />
          <div className="absolute bottom-0 left-1/3 w-[350px] h-[350px] rounded-full blur-[100px] opacity-[0.08] bg-[var(--brand-primary)]" />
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
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col gap-6"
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
                  About Our Agency
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-foreground"
              >
                We Turn{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "var(--gradient-hero)" }}
                >
                  Influence
                </span>{" "}
                Into Measurable Growth
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg text-foreground/60 max-w-lg leading-relaxed"
              >
                A performance-driven influencer marketing agency helping ambitious
                brands scale through authentic creator partnerships, strategic
                storytelling, and data-backed execution.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_4px_rgba(124,58,237,0.45)]"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  Work With Us <ArrowRight size={16} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold border border-[var(--brand-primary)] text-[var(--brand-primary)] transition-all duration-300 hover:bg-[var(--surface)]"
                >
                  Our Services
                </Link>
              </motion.div>

              {/* Inline stats */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-8 pt-2">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span
                      className="text-2xl font-bold bg-clip-text text-transparent"
                      style={{ backgroundImage: "var(--gradient-hero)" }}
                    >
                      {s.value}
                    </span>
                    <span className="text-xs text-foreground/50 uppercase tracking-wider mt-0.5">
                      {s.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — abstract layered visual */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative flex items-center justify-center min-h-[380px]"
            >
              {/* Central glow blob */}
              <div
                aria-hidden
                className="absolute inset-0 m-auto w-4/5 h-4/5 rounded-full blur-[90px] opacity-25"
                style={{
                  background:
                    "radial-gradient(circle, var(--brand-primary) 0%, var(--brand-accent) 100%)",
                }}
              />
              {/* Morphing ring */}
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="absolute w-72 h-72 rounded-full border border-[var(--brand-primary)] opacity-20"
                style={{ borderStyle: "dashed" }}
              />
              <motion.div
                aria-hidden
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-52 h-52 rounded-full border border-[var(--brand-accent)] opacity-15"
                style={{ borderStyle: "dashed" }}
              />

              {/* Center card */}
              <div
                className="relative z-10 rounded-2xl p-8 text-center max-w-xs"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "var(--glass-shadow)",
                }}
              >
                <div
                  className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  <Users size={28} className="text-white" />
                </div>
                <p className="text-3xl font-extrabold text-foreground">4M+</p>
                <p className="text-sm text-foreground/60 mt-1">Global Audience Reached</p>
                <div className="mt-4 flex justify-center gap-2">
                  {["B2C", "B2B", "D2C", "SaaS"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full text-[10px] font-medium text-[var(--brand-primary)]"
                      style={{
                        background: "color-mix(in srgb, var(--brand-primary) 14%, transparent)",
                        border: "1px solid color-mix(in srgb, var(--brand-primary) 28%, transparent)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Floating side badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-6 right-6 rounded-xl p-3 text-xs font-semibold text-white"
                style={{
                  background: "var(--gradient-hero)",
                  boxShadow: "0 0 18px rgba(124,58,237,0.4)",
                }}
              >
                98% Satisfaction
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-10 left-4 rounded-xl p-3 text-xs font-semibold"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(12px)",
                  color: "var(--brand-accent)",
                }}
              >
                120+ Creators
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ COMPANY STORY / TIMELINE ═══════════════ */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 w-[400px] h-[400px] rounded-full blur-[140px] opacity-[0.08] bg-[var(--brand-accent)]"
        />

        <div className="container-shell">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-14"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3"
            >
              Our Journey
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground"
            >
              Built For Modern{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                Brands
              </span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-foreground/60 text-lg leading-relaxed"
            >
              Founded with a vision to bridge brands and digital culture, we
              combine creativity with analytics to deliver campaigns that perform.
            </motion.p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--brand-primary)] to-transparent opacity-30 -translate-x-1/2" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  variants={i % 2 === 0 ? fadeLeft : fadeRight}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                    i % 2 !== 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content card */}
                  <div className="flex-1">
                    <div
                      className="rounded-2xl p-6 group cursor-default transition-all duration-300 hover:-translate-y-1"
                      style={{
                        background: "var(--glass-bg)",
                        border: "1px solid var(--glass-border)",
                        backdropFilter: "blur(12px)",
                        boxShadow: "var(--shadow-card)",
                      }}
                    >
                      <p
                        className="text-xs font-semibold uppercase tracking-[0.2em] mb-2 transition-colors"
                        style={{ color: "var(--brand-primary)" }}
                      >
                        {m.year}
                      </p>
                      <h3 className="text-xl font-bold text-foreground mb-2">{m.title}</h3>
                      <p className="text-foreground/60 leading-relaxed">{m.description}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex w-10 flex-shrink-0 items-center justify-center">
                    <div
                      className="w-4 h-4 rounded-full shadow-[0_0_12px_var(--brand-glow)]"
                      style={{ background: "var(--gradient-hero)" }}
                    />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ MISSION & VISION ════════════════════════ */}
      <section className="relative py-24 overflow-hidden" style={{ background: "var(--surface)" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full blur-[130px] opacity-[0.10] bg-[var(--brand-primary)]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--brand-accent)]" />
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
              What Drives Us
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground"
            >
              Mission & Vision
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                Icon: Target,
                label: "Mission",
                color: "var(--brand-primary)",
                text: "To help brands grow through strategic influencer partnerships that deliver authentic engagement and real business results — with full transparency at every step.",
              },
              {
                Icon: Eye,
                label: "Vision",
                color: "var(--brand-accent)",
                text: "To become the leading global influencer performance agency known for transparency, measurable ROI, and innovation that shapes the future of digital marketing.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                variants={i === 0 ? fadeLeft : fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="relative rounded-2xl p-8 overflow-hidden group"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                {/* Glow accent */}
                <div
                  aria-hidden
                  className="absolute top-0 left-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ background: item.color }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: `color-mix(in srgb, ${item.color} 16%, transparent)`,
                    border: `1px solid color-mix(in srgb, ${item.color} 30%, transparent)`,
                  }}
                >
                  <item.Icon size={22} style={{ color: item.color }} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{item.label}</h3>
                <p className="text-foreground/60 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ CORE PRINCIPLES ═════════════════════════ */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-1/3 w-[300px] h-[300px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--brand-primary)]"
        />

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
              How We Work
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground"
            >
              Our Core Principles
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="rounded-2xl p-6 group relative overflow-hidden"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div
                  aria-hidden
                  className="absolute -top-4 -right-4 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-500 bg-[var(--brand-primary)]"
                />
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: "color-mix(in srgb, var(--brand-primary) 14%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--brand-primary) 28%, transparent)",
                  }}
                >
                  <p.Icon size={20} className="text-[var(--brand-primary)]" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ WHY CHOOSE US ═══════════════════════════ */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "var(--surface)" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full blur-[140px] opacity-[0.08] bg-[var(--brand-accent)]" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--brand-primary)]" />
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
              Why ZeroPower
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground"
            >
              Why Brands Choose Us
            </motion.h2>
          </motion.div>

          {/* Step-based horizontal layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex gap-5 rounded-2xl p-6 group"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "var(--gradient-hero)",
                    boxShadow: "0 0 18px rgba(124,58,237,0.35)",
                    color: "#fff",
                  }}
                >
                  {item.number}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1.5">{item.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ TEAM SECTION ════════════════════════════ */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--brand-primary)]"
        />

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
              The Team
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground"
            >
              Experts Behind The Strategy
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl mx-auto text-foreground/60 text-lg leading-relaxed"
            >
              Marketing strategists, data analysts, creative directors, and
              campaign managers dedicated to exceptional results.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                pillar: "Strategy",
                description: "Architects of growth. We design structured campaigns built on deep market insight and brand alignment.",
                skills: ["Brand Positioning", "Growth Frameworks", "Market Analysis"],
              },
              {
                pillar: "Creative",
                description: "Storytellers who capture attention. We craft compelling narratives that resonate with modern audiences.",
                skills: ["Content Direction", "Visual Identity", "Campaign Concepts"],
              },
              {
                pillar: "Analytics",
                description: "Data-obsessed performance specialists who turn numbers into actionable insights and measurable ROI.",
                skills: ["ROI Tracking", "Attribution Models", "Performance Dashboards"],
              },
            ].map((team, i) => (
              <motion.div
                key={team.pillar}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="relative rounded-2xl p-7 overflow-hidden group"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                {/* Top gradient bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{ background: "var(--gradient-hero)" }}
                />

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)] mb-3 mt-2">
                  Team Pillar
                </p>
                <h3 className="text-2xl font-bold text-foreground mb-3">{team.pillar}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed mb-5">
                  {team.description}
                </p>

                <ul className="space-y-2">
                  {team.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-sm text-foreground/70">
                      <CheckCircle2 size={14} className="text-[var(--brand-primary)] flex-shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ FINAL CTA ═══════════════════════════════ */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "var(--surface)" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[140px] opacity-[0.15] bg-[var(--brand-primary)]" />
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
              Ready to Grow?
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight"
            >
              Let's Build Something{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                Impactful
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-foreground/60 text-lg leading-relaxed">
              Whether you're launching a product or scaling globally, we're ready to help you grow with precision and purpose.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_4px_rgba(124,58,237,0.45)]"
                style={{ background: "var(--gradient-hero)" }}
              >
                Start Your Campaign <ArrowRight size={16} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold border border-[var(--brand-primary)] text-[var(--brand-primary)] transition-all duration-300 hover:bg-[var(--surface)]"
              >
                View Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
