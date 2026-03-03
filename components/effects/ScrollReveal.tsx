'use client';

import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

interface ScrollRevealProps {
  children: React.ReactNode;
  /** Intersection threshold (0–1) */
  threshold?: number;
  /** Delay in milliseconds before revealing */
  delay?: number;
  /** Additional CSS classes */
  className?: string;
  /** Direction of the reveal animation */
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  threshold = 0.2,
  delay = 0,
  className,
  direction = 'up',
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [threshold]);

  const directionClass = `reveal-${direction}`;

  return (
    <div
      ref={ref}
      className={clsx(
        'scroll-reveal',
        directionClass,
        isVisible && 'revealed',
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};