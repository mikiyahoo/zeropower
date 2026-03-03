'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const handleOpenForm = () => {
    const event = new CustomEvent('open-contact-form');
    window.dispatchEvent(event);
  };

  return (
    <section className="section-shell relative overflow-hidden bg-background">
      {/* Animated background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Violet orb - floating animation */}
        <motion.div
          className="absolute -top-20 -left-20 w-[400px] h-[400px] rounded-full blur-[120px] opacity-40"
          style={{
            background: 'radial-gradient(circle, var(--brand-primary) 0%, transparent 70%)',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Cyan orb - floating animation (delayed) */}
        <motion.div
          className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full blur-[120px] opacity-40"
          style={{
            background: 'radial-gradient(circle, var(--brand-accent) 0%, transparent 70%)',
          }}
          animate={{
            y: [0, 30, 0],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        />
        
        {/* Center glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20"
          style={{
            background: 'radial-gradient(circle, var(--brand-primary) 0%, var(--brand-accent) 50%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Glass card container */}
      <div className="container-shell relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto w-full"
        >
          {/* Glass morphism card */}
          <div className="relative rounded-3xl p-8 md:p-12 lg:p-16 text-center overflow-hidden">
            {/* Glass effect background */}
            <div 
              className="absolute inset-0 rounded-3xl"
              style={{
                background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(15, 15, 20, 0.9) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(124, 58, 237, 0.2)',
                boxShadow: '0 0 60px rgba(124, 58, 237, 0.15), 0 0 100px rgba(6, 182, 212, 0.1)',
              }}
            />
            
            {/* Glow accents behind content */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />

            {/* Content */}
            <div className="relative z-10">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8"
                style={{
                  background: 'rgba(124, 58, 237, 0.15)',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  color: 'var(--brand-primary)',
                }}
              >
                <MessageCircle size={14} />
                Let&apos;s Talk
              </motion.div>

              {/* Heading with gradient */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              >
                Ready to{' '}
                <span 
                  className="inline-block bg-gradient-to-r from-violet-400 via-violet-500 to-cyan-400 bg-[length:200%_auto] bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'var(--gradient-hero)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Transform Your Business
                </span>
                ?
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
              >
                                Let&apos;s create something extraordinary together. Our team is here to help you achieve remarkable results.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                {/* Primary CTA - Get Started Today */}
                <motion.button
                  onClick={handleOpenForm}
                  className="group relative px-8 py-4 text-lg font-semibold text-white rounded-full overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {/* Gradient background */}
                  <div 
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'var(--gradient-hero)',
                    }}
                  />
                  
                  {/* Glow effect */}
                  <div 
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      boxShadow: '0 0 30px var(--brand-glow), 0 0 60px var(--brand-glow-cyan)',
                    }}
                  />
                  
                  {/* Button content */}
                  <span className="relative flex items-center gap-2">
                    Get Started Today
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.button>

                {/* Secondary CTA - Or Contact Us */}
                <motion.a
                  href="mailto:hello@zeropower.com"
                  className="px-8 py-4 text-lg font-medium text-white rounded-full transition-all duration-200"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    background: 'rgba(124, 58, 237, 0.2)',
                    border: '1px solid rgba(124, 58, 237, 0.5)',
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  Or Contact Us
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
