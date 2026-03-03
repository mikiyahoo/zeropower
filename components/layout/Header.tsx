'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { HamburgerButton } from '@/components/layout/HamburgerButton';
import { FullscreenMenu } from '@/components/layout/FullscreenMenu';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || desktopMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen, desktopMenuOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopMenuOpen(false);
  }, [pathname]);

  const showSolidHeader = isScrolled || mobileOpen || desktopMenuOpen;

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 w-full z-50 transition-[background-color,border-color,backdrop-filter] duration-300"
        style={{
          background: showSolidHeader ? 'var(--header-bg)' : 'transparent',
          backdropFilter: showSolidHeader ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: showSolidHeader ? 'blur(16px)' : 'none',
          borderBottom: showSolidHeader ? '1px solid var(--surface-border)' : '1px solid transparent',
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-shell">
          <div className="flex items-center justify-between h-[4.5rem] md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/logos/zeropower-logo-white.png"
                alt="ZeroPower Logo"
                width={140}
                height={36}
                className="h-auto"
                priority
              />
            </Link>

            {/* Desktop Nav - center */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 group ${
                    pathname === link.href
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {pathname === link.href && (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'var(--gradient-card)', border: '1px solid var(--surface-border)' }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                  <span
                    className={`absolute bottom-1 left-3 right-3 h-[2px] origin-left rounded-full bg-[var(--brand-primary)] transition-transform duration-300 ease-out ${
                      pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* Right: Theme toggle + CTA */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              <motion.button
                onClick={() => {
                  const event = new CustomEvent('open-contact-form');
                  window.dispatchEvent(event);
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg"
                style={{
                  background: 'var(--gradient-hero)',
                  boxShadow: '0 0 20px var(--brand-glow)',
                }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Let's Talk
              </motion.button>
              <HamburgerButton open={desktopMenuOpen} onClick={() => setDesktopMenuOpen((prev) => !prev)} />
            </div>

            {/* Mobile: theme toggle + hamburger */}
            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-lg text-foreground hover:bg-[hsl(var(--muted))] transition-colors"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0"
              style={{ background: 'var(--overlay-backdrop)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="absolute top-0 right-0 z-[70] h-full w-80 max-w-full flex flex-col"
              style={{
                background: 'hsl(var(--card))',
                borderLeft: '1px solid var(--surface-border)',
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 h-20 border-b"
                style={{ borderColor: 'var(--surface-border)' }}>
                <Image
                  src="/logos/zeropower-logo-white.png"
                  alt="ZeroPower Logo"
                  width={120}
                  height={32}
                  className="h-auto"
                />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-1 px-4 py-8 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 + 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                        pathname === link.href
                          ? 'text-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                      style={pathname === link.href ? {
                        background: 'var(--gradient-card)',
                        border: '1px solid var(--surface-border)',
                      } : {}}
                    >
                      <span className="text-xs font-mono opacity-40">0{i + 1}</span>
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* CTA */}
              <div className="px-6 pb-10">
                <motion.button
                  onClick={() => {
                    setMobileOpen(false);
                    setTimeout(() => {
                      const event = new CustomEvent('open-contact-form');
                      window.dispatchEvent(event);
                    }, 300);
                  }}
                  className="w-full py-3.5 text-sm font-semibold text-white rounded-xl"
                  style={{ background: 'var(--gradient-hero)' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Let's Talk
                </motion.button>
                <p className="text-center text-xs text-muted-foreground mt-4">
                  hello@zeropower.com
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <FullscreenMenu open={desktopMenuOpen} onClose={() => setDesktopMenuOpen(false)} />
    </>
  );
};
