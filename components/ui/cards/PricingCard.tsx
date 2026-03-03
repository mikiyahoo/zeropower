import React from 'react';
import clsx from 'clsx';

interface PricingCardProps {
  title: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  badge?: string;
  cta?: React.ReactNode;
  className?: string;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  features,
  isPopular = false,
  badge,
  cta,
  className,
}) => {
  return (
    <div className={clsx('card pricing-card', { popular: isPopular }, className)}>
      {badge && <span className="badge">{badge}</span>}
      <h3>{title}</h3>
      <div className="price">{price}</div>
      <ul>
        {features.map((feature, idx) => (
          <li key={idx}>{feature}</li>
        ))}
      </ul>
      {cta}
    </div>
  );
};