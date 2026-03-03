"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Hana Tesfaye",
    role: "CEO",
    company: "Addis Growth Labs",
    image: "/images/dummy-name.jpg",
    quote:
      "ZeroPower transformed our digital strategy completely. Our organic traffic increased by 340% in just 6 months. Their team is incredibly strategic and data-driven.",
    rating: 5,
  },
  {
    id: 2,
    name: "Samuel Bekele",
    role: "Marketing Director",
    company: "Blue Nile Digital",
    image: "/images/dummy-name.jpg",
    quote:
      "The ROI we've seen from their PPC campaigns is outstanding. They don't just run ads — they build conversion machines. Best marketing investment we've made.",
    rating: 5,
  },
  {
    id: 3,
    name: "Lulit Assefa",
    role: "Founder",
    company: "Sheba Creative Studio",
    image: "/images/dummy-name.jpg",
    quote:
      "Their content strategy helped us establish thought leadership in our industry. The quality of work and attention to detail is unmatched.",
    rating: 5,
  },
  {
    id: 4,
    name: "Dawit Mekonnen",
    role: "VP of Growth",
    company: "Ethio Scale Solutions",
    image: "/images/dummy-name.jpg",
    quote:
      "Working with ZeroPower feels like having an in-house marketing team. They're responsive, creative, and always ahead of the curve.",
    rating: 5,
  },
];

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[0] }) {
  return (
    <motion.div
      className="relative flex flex-col h-full rounded-2xl border border-[var(--surface-border)] bg-white/5 backdrop-blur-sm p-6 md:p-8 overflow-hidden group"
      whileHover={{ y: -6, boxShadow: "0 0 28px 2px var(--brand-glow)" }}
      transition={{ duration: 0.3 }}
    >
      {/* Subtle inner glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[color-mix(in_srgb,var(--brand-primary)_14%,transparent)] to-[color-mix(in_srgb,var(--brand-accent)_8%,transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Quote icon */}
      <div className="mb-5">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[color-mix(in_srgb,var(--brand-primary)_26%,transparent)] to-[color-mix(in_srgb,var(--brand-accent)_20%,transparent)]">
          <Quote className="w-6 h-6 text-[var(--brand-primary)]" />
        </div>
      </div>

      {/* Quote text */}
      <p className="text-muted-foreground leading-relaxed text-sm md:text-base flex-1 mb-6">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Star rating */}
      <div className="flex gap-1 mb-5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[var(--brand-primary)] text-[var(--brand-primary)]" />
        ))}
      </div>

      {/* Client info */}
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[var(--surface-border)] shrink-0">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">
            {testimonial.role} &middot; {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  // Number of visible cards based on breakpoint — we derive a "page" from activeIndex
  // For simplicity, we track activeIndex as the first visible card index
  // and use CSS grid to show 1/2/3 cards. We slide by 1 each time.
  const total = testimonials.length;

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(goNext, 5000);
    return () => clearInterval(interval);
  }, [isPaused, goNext]);

  // Build the ordered list starting from activeIndex
  const orderedTestimonials = [
    testimonials[activeIndex % total],
    testimonials[(activeIndex + 1) % total],
    testimonials[(activeIndex + 2) % total],
    testimonials[(activeIndex + 3) % total],
  ];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
    }),
  };

  return (
    <section className="section-shell relative bg-background overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-[color-mix(in_srgb,var(--brand-primary)_15%,transparent)] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-[color-mix(in_srgb,var(--brand-accent)_12%,transparent)] rounded-full blur-3xl pointer-events-none" />

      <div className="relative container-shell">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--brand-primary)] text-sm font-medium mb-5">
            Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our partners have to say about working with us.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left arrow */}
          <button
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] backdrop-blur-sm flex items-center justify-center text-foreground hover:border-[var(--brand-primary)] hover:shadow-[0_0_16px_var(--brand-glow)] transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right arrow */}
          <button
            onClick={goNext}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] backdrop-blur-sm flex items-center justify-center text-foreground hover:border-[var(--brand-primary)] hover:shadow-[0_0_16px_var(--brand-glow)] transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards grid */}
          <div className="overflow-hidden px-6 md:px-8">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {orderedTestimonials.slice(0, 3).map((testimonial) => (
                  <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > activeIndex ? 1 : -1);
                setActiveIndex(i);
              }}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === activeIndex
                  ? "w-8 h-2.5 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]"
                  : "w-2.5 h-2.5 bg-slate-600 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
