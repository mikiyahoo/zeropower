'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  company: z.string().optional(),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

export const PopupForm: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-contact-form', handleOpen);
    return () => window.removeEventListener('open-contact-form', handleOpen);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStatus('idle');
      reset();
    }, 300);
  };

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      reset();
      setTimeout(() => handleClose(), 3000);
    } catch {
      setStatus('error');
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all duration-200 focus:ring-2";
  const inputStyle = {
    border: '1px solid var(--surface-border)',
    background: 'var(--surface)',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{ background: 'var(--overlay-backdrop)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl"
            style={{
              background: 'hsl(var(--card) / 0.96)',
              border: '1px solid var(--surface-border)',
              boxShadow: '0 25px 80px rgba(0,0,0,0.45), 0 0 48px var(--brand-glow)',
            }}
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="flex items-start justify-between p-6 pb-0">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Let&apos;s Talk</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Tell us about your project and we&apos;ll get back to you within 24 hours.
                </p>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close contact form"
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Separator */}
            <div className="mx-6 mt-4 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--brand-primary), transparent)' }} />

            {/* Form */}
            <div className="p-6">
              {status === 'success' ? (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle className="mx-auto mb-4" size={56} style={{ color: 'var(--brand-accent)' }} />
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thank you for reaching out. We'll respond within 24 hours.
                    Check your inbox for a confirmation email.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Full Name <span style={{ color: 'var(--brand-primary)' }}>*</span>
                      </label>
                      <input
                        {...register('name')}
                        placeholder="John Smith"
                        className={inputClass}
                        style={inputStyle}
                      />
                      {errors.name && (
                        <p className="text-xs mt-1" style={{ color: 'hsl(var(--destructive))' }}>
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Company
                      </label>
                      <input
                        {...register('company')}
                        placeholder="Your Company"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      Email Address <span style={{ color: 'var(--brand-primary)' }}>*</span>
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="you@company.com"
                      className={inputClass}
                      style={inputStyle}
                    />
                    {errors.email && (
                      <p className="text-xs mt-1" style={{ color: 'hsl(var(--destructive))' }}>
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      Subject <span style={{ color: 'var(--brand-primary)' }}>*</span>
                    </label>
                    <input
                      {...register('subject')}
                      placeholder="How can we help you?"
                      className={inputClass}
                      style={inputStyle}
                    />
                    {errors.subject && (
                      <p className="text-xs mt-1" style={{ color: 'hsl(var(--destructive))' }}>
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      Message <span style={{ color: 'var(--brand-primary)' }}>*</span>
                    </label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      placeholder="Tell us about your project, goals, and timeline..."
                      className={inputClass + ' resize-none'}
                      style={inputStyle}
                    />
                    {errors.message && (
                      <p className="text-xs mt-1" style={{ color: 'hsl(var(--destructive))' }}>
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div className="px-4 py-3 rounded-xl text-sm"
                      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171' }}>
                      Something went wrong. Please try again or email us directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white rounded-xl transition-all duration-200 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{
                      background: 'var(--gradient-hero)',
                      boxShadow: '0 0 25px var(--brand-glow)',
                    }}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-muted-foreground">
                    We typically respond within 24 hours on business days.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
