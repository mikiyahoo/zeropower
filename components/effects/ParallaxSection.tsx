import React from 'react';
import clsx from 'clsx';

interface ParallaxSectionProps {
  children: React.ReactNode;
  /** Background image URL */
  bgImage?: string;
  /** Additional CSS classes */
  className?: string;
}

export const ParallaxSection: React.FC<ParallaxSectionProps> = ({
  children,
  bgImage,
  className,
}) => {
  const style = bgImage
    ? {
        backgroundImage: `url(${bgImage})`,
      }
    : undefined;

  return (
    <section
      className={clsx('parallax-section', className)}
      style={style}
    >
      {children}
    </section>
  );
};