import React from 'react';
import clsx from 'clsx';
import { Container } from './Container';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  alt?: boolean;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  className,
  alt = false,
  id,
}) => {
  return (
    <section
      id={id}
      className={clsx(
        'section',
        alt && 'section-alt',
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
};
