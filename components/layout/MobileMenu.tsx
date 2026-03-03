'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-40 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'rgba(10, 10, 15, 0.85)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
            onClick={onClose}
          />

          {/* Slide-in Drawer */}
          <motion.div
            className="absolute top-0 right-0 h-full w-[320px] max-w-full flex flex-col"
            style={{
              background: 'linear-gradient(160deg, rgba(20,10,40,0.97) 0%, rgba(10,10,20,0.99) 100%)',
              borderLeft: '1px solid rgba(124,58,237,0.2)',
              boxShadow: '-20px 0 60px rgba(124,58,237,0.15)',
            }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header Row */}
            <div
              className="flex items-center justify-between px-6 h-20"
              style={{ borderBottom: '1px solid rgba(124,58,237,0.15)' }}
            >
              <Link href="/" onClick={onClose}>
                <Image
                  src="/logos/zeropower-logo-white.png"
                  alt="ZeroPower Logo"
                  width={120}
                  height={32}
                  className="h-auto"
                />
              </Link>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 px-5 py-8 flex flex-col gap-1 overflow-y-auto">
              {menuItems.map((item, i) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 + 0.1, ease: [0.16, 1, 0.3, 1], duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 group"
                      style={
                        isActive
                          ? {
                              background: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.1))',
                              border: '1px solid rgba(124,58,237,0.35)',
                              color: 'white',
                            }
                          : {
                              color: 'rgba(255,255,255,0.6)',
                              border: '1px solid transparent',
                            }
                      }
                    >
                      <span
                        className="text-xs font-mono transition-colors duration-200"
                        style={{ color: isActive ? '#7c3aed' : 'rgba(255,255,255,0.25)' }}
                      >
                        0{i + 1}
                      </span>
                      <span className="group-hover:text-white transition-colors duration-200">
                        {item.label}
                      </span>
                      {isActive && (
                        <span
                          className="ml-auto w-1.5 h-1.5 rounded-full"
                          style={{ background: '#7c3aed' }}
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Footer */}
            <motion.div
              className="px-6 pb-10 flex flex-col gap-4"
              style={{ borderTop: '1px solid rgba(124,58,237,0.15)', paddingTop: '1.5rem' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">Theme</span>
                <ThemeToggle />
              </div>
              <motion.button
                onClick={() => {
                  onClose();
                  setTimeout(() => {
                    const event = new CustomEvent('open-contact-form');
                    window.dispatchEvent(event);
                  }, 300);
                }}
                className="w-full py-3.5 text-sm font-semibold text-white rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                  boxShadow: '0 0 24px rgba(124,58,237,0.4)',
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Let's Talk
              </motion.button>
              <p className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                hello@zeropower.com
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
