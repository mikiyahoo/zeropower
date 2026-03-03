'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const servicesLinks = [
  { label: 'SEO', href: '/services' },
  { label: 'Social Media Marketing', href: '/services' },
  { label: 'Content Marketing', href: '/services' },
  { label: 'Performance Marketing', href: '/services' },
  { label: 'Web Design', href: '/services' },
];

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
];

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-card to-background">
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500 via-50% to-cyan-500" />

      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl bg-violet-600" />
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl bg-cyan-600" />
      </div>

      <div className="container-shell section-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12"
        >
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <Image
                src="/logos/zeropower-logo-white.png"
                alt="ZeroPower Logo"
                width={140}
                height={36}
                className="h-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Transform your digital presence into revenue.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surface)] border border-violet-500/30 text-muted-foreground hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(124, 58, 237, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-sm font-bold text-foreground mb-5 tracking-wide relative inline-block">
              Services
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500" />
            </h3>
            <ul className="space-y-3">
              {servicesLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-violet-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-sm font-bold text-foreground mb-5 tracking-wide relative inline-block">
              Company
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500" />
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-bold text-foreground mb-5 tracking-wide relative inline-block">
              Get in Touch
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500" />
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@zeropower.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-violet-400 transition-colors duration-200 group"
                >
                  <Mail size={16} className="shrink-0 text-cyan-400 group-hover:text-violet-400 transition-colors" />
                  hello@zeropower.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-violet-400 transition-colors duration-200 group"
                >
                  <Phone size={16} className="shrink-0 text-cyan-400 group-hover:text-violet-400 transition-colors" />
                  +1 (555) 123-4567
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin size={16} className="shrink-0 text-cyan-400 mt-0.5" />
                  <span>
                    123 Marketing Street<br />
                    San Francisco, CA
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="mt-12 pt-8 relative">
          <div className="h-px w-full bg-slate-800" />
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ZeroPower. All rights reserved. | Built with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
