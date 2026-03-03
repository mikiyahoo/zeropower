'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, X } from 'lucide-react';
import { useTheme } from 'next-themes';

interface FullscreenMenuProps {
  open: boolean;
  onClose: () => void;
}

const menuLinks = [
  { number: '01', label: 'Home', href: '/' },
  { number: '02', label: 'About', href: '/about' },
  { number: '03', label: 'Services', href: '/services' },
  { number: '04', label: 'Ecosystem', href: '/services' },
  { number: '05', label: 'Intelligence', href: '/blog' },
  { number: '06', label: 'Case Studies', href: '/blog' },
  { number: '07', label: 'Contact', href: '/contact' },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
];

export const FullscreenMenu: React.FC<FullscreenMenuProps> = ({ open, onClose }) => {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[90]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(80% 120% at 90% 10%, color-mix(in srgb, var(--brand-primary) 24%, transparent), transparent 60%), radial-gradient(90% 130% at 10% 90%, color-mix(in srgb, var(--brand-accent) 16%, transparent), transparent 60%), hsl(var(--background) / 0.92)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
            }}
          />

          <div className="relative z-10 flex h-full flex-col">
            <div className="container-shell flex h-20 items-center justify-end">
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] text-foreground transition-colors duration-200 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="container-shell flex-1 py-8 md:py-12">
              <div className="grid h-full grid-cols-1 gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
                <motion.nav
                  className="flex flex-col justify-center gap-3"
                  initial={{ opacity: 0, x: -36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {menuLinks.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ delay: 0.05 + index * 0.045, duration: 0.28 }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-end gap-5 rounded-2xl px-2 py-1.5 text-foreground transition-colors duration-300 hover:text-[var(--brand-primary)]"
                      >
                        <span className="w-8 text-xs font-semibold tracking-[0.18em] text-muted-foreground transition-all duration-300 group-hover:text-[var(--brand-primary)] group-hover:tracking-[0.22em]">
                          {item.number}
                        </span>
                        <span className="relative text-4xl font-semibold leading-tight tracking-tight transition-all duration-300 group-hover:tracking-normal md:text-5xl">
                          {item.label}
                          <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[var(--brand-primary)] transition-all duration-250 group-hover:w-full" />
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    className="mt-6 h-px w-full max-w-md"
                    style={{ background: 'linear-gradient(90deg, transparent, color-mix(in srgb, var(--brand-primary) 65%, transparent), transparent)' }}
                    initial={{ opacity: 0, scaleX: 0.6 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.26, duration: 0.35 }}
                  />
                </motion.nav>

                <motion.aside
                  className="flex flex-col justify-between lg:pl-8"
                  initial={{ opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                >
                  <div className="space-y-8">
                    <div
                      className="rounded-3xl p-6"
                      style={{
                        background: 'linear-gradient(160deg, color-mix(in srgb, var(--surface) 75%, transparent), color-mix(in srgb, var(--surface) 40%, transparent))',
                        border: '1px solid var(--surface-border)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                      }}
                    >
                    <Image
                      src="/logos/zeropower-logo-white.png"
                      alt="ZeroPower Logo"
                      width={190}
                      height={50}
                      className={`h-auto ${resolvedTheme === 'light' ? 'brightness-0 invert' : ''}`}
                    />
                    <div className="mt-6 h-px w-16 bg-[var(--brand-primary)]" />
                    <p className="mt-6 max-w-md text-2xl font-medium leading-tight text-foreground md:text-3xl">
                      Growth systems for ambitious brands.
                    </p>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                      Strategic digital marketing, performance media, and execution designed to convert attention into long-term revenue.
                    </p>
                    <div className="mt-6 space-y-4">
                      <a
                        href="mailto:hello@zeropower.com"
                        className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                      >
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--brand-primary)] transition-all duration-200 group-hover:border-[var(--brand-primary)]">
                          <Mail size={16} />
                        </span>
                        hello@zeropower.com
                      </a>
                      <a
                        href="tel:+251911000000"
                        className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                      >
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--brand-primary)] transition-all duration-200 group-hover:border-[var(--brand-primary)]">
                          <Phone size={16} />
                        </span>
                        +251 911 000 000
                      </a>
                      <div className="group flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--brand-primary)]">
                          <MapPin size={16} />
                        </span>
                        Bole, Addis Ababa
                      </div>
                    </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-transparent text-muted-foreground transition-all duration-200 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] hover:shadow-[0_0_16px_var(--brand-glow)]"
                      >
                        <social.icon size={18} />
                      </a>
                    ))}
                  </div>
                </motion.aside>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
