'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface HamburgerButtonProps {
  open: boolean;
  onClick: () => void;
  className?: string;
}

export const HamburgerButton: React.FC<HamburgerButtonProps> = ({ open, onClick, className }) => {
  return (
    <button
      type="button"
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={open}
      onClick={onClick}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] text-foreground transition-colors duration-200 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 ${className ?? ''}`}
    >
      <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      <span className="relative block h-4 w-5">
        <motion.span
          className="absolute left-0 top-0 h-[2px] w-5 rounded-full bg-current"
          animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="absolute left-0 top-[6px] h-[2px] w-5 rounded-full bg-current"
          animate={open ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="absolute left-0 top-[12px] h-[2px] w-5 rounded-full bg-current"
          animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>
    </button>
  );
};
