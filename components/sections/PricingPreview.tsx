'use client';

import React from 'react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Grid } from '@/components/layout/Grid';
import { PricingCard } from '@/components/ui/cards/PricingCard';
import { ScrollReveal } from '@/components/effects/ScrollReveal';
import { PrimaryButton } from '@/components/ui/buttons/PrimaryButton';
import { GlowWrapper } from '@/components/effects/GlowWrapper';

interface PricingPreviewProps {
  className?: string;
}

export const PricingPreview: React.FC<PricingPreviewProps> = ({ className }) => {
  const plans = [
    {
      title: 'Starter',
      price: '$2.5K',
      features: [
        'Basic strategy session',
        '1 campaign',
        'Monthly reporting',
        'Email support',
      ],
      isPopular: false,
    },
    {
      title: 'Professional',
      price: '$5K',
      features: [
        'Full strategy workshop',
        '3 concurrent campaigns',
        'Bi-weekly reporting',
        'Priority support',
        'Content creation',
      ],
      isPopular: true,
      badge: 'Most Popular',
    },
    {
      title: 'Elite',
      price: '$10K+',
      features: [
        'Custom strategy',
        'Unlimited campaigns',
        'Real-time dashboard',
        'Dedicated account manager',
        'Full content suite',
      ],
      isPopular: false,
    },
  ];

  return (
    <Section className={className}>
      <Container>
        <ScrollReveal direction="up">
          <h2 className="text-center">Simple, Transparent Pricing</h2>
          <p className="text-center text-slate mb-4">
            Choose the plan that fits your goals
          </p>
        </ScrollReveal>

        <Grid cols={{ default: 1, md: 2, lg: 3 }} gap="lg">
          {plans.map((plan, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 100}>
              <GlowWrapper color={plan.isPopular ? 'lime' : 'blue'} intensity="subtle">
                <PricingCard
                  title={plan.title}
                  price={plan.price}
                  features={plan.features}
                  isPopular={plan.isPopular}
                  badge={plan.badge}
                  cta={
                    <PrimaryButton fullWidth arrow>
                      Get Started
                    </PrimaryButton>
                  }
                />
              </GlowWrapper>
            </ScrollReveal>
          ))}
        </Grid>

        <div className="text-center mt-4">
          <ScrollReveal direction="up">
            <PrimaryButton arrow>Compare All Plans</PrimaryButton>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
};