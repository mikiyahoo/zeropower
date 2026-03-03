'use client';

import React from 'react';
import { BarChart3, Handshake, LineChart, PenLine, TrendingUp, type LucideIcon } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Grid } from '@/components/layout/Grid';
import { ServiceCard } from '@/components/ui/cards/ServiceCard';
import { ScrollReveal } from '@/components/effects/ScrollReveal';
import { PrimaryButton } from '@/components/ui/buttons/PrimaryButton';

interface ServicesOverviewProps {
  className?: string;
}

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({ className }) => {
  const services: ServiceItem[] = [
    {
      icon: BarChart3,
      title: 'Strategy',
      description:
        'Data-driven strategies that align with your business goals and target audience.',
    },
    {
      icon: Handshake,
      title: 'Matching',
      description:
        'Connect with the right partners, influencers, and platforms to amplify your reach.',
    },
    {
      icon: PenLine,
      title: 'Content',
      description:
        'Compelling content that tells your story and drives engagement across channels.',
    },
    {
      icon: TrendingUp,
      title: 'Paid Media',
      description:
        'Optimized ad campaigns that maximize ROI and deliver qualified traffic.',
    },
    {
      icon: LineChart,
      title: 'Analytics',
      description:
        'Deep insights and reporting to continuously improve performance.',
    },
  ];

  return (
    <Section className={className}>
      <Container>
        <ScrollReveal direction="up">
          <h2 className="text-center">Our Services</h2>
          <p className="text-center text-slate mb-4">
            Comprehensive solutions tailored to your needs
          </p>
        </ScrollReveal>

        <Grid cols={{ default: 1, md: 2, lg: 3 }} gap="lg">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={index} direction="up" delay={index * 100}>
                <ServiceCard
                  icon={<Icon size={36} strokeWidth={1.8} aria-hidden="true" />}
                  title={service.title}
                  description={service.description}
                />
              </ScrollReveal>
            );
          })}
        </Grid>

        <div className="text-center mt-4">
          <ScrollReveal direction="up">
            <PrimaryButton arrow>View All Services</PrimaryButton>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
};