'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Zap, Clock, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  title: 'Ready to Transform Your Workflow?',
  subtitle:
    'Join thousands of businesses automating their processes and accelerating growth with our intelligent workflow solution.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Schedule Demo',
  secondaryCtaHref: '/demo',
  features: ['No setup fees - Start in minutes', '14-day free trial', 'Cancel anytime'],
  stats: [
    { icon: 'Zap', value: '10x', label: 'Faster Processing' },
    { icon: 'Clock', value: '80%', label: 'Time Saved' },
    { icon: 'TrendingUp', value: '300%', label: 'ROI Increase' },
  ],
  backgroundGradient: true,
  testimonial:
    "This automation platform transformed our entire operation. We're processing 10x more workflows with half the effort.",
  testimonialAuthor: 'Sarah Chen, Operations Director',
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="h-6 w-6" />;
      case 'Clock':
        return <Clock className="h-6 w-6" />;
      case 'TrendingUp':
        return <TrendingUp className="h-6 w-6" />;
      default:
        return <Zap className="h-6 w-6" />;
    }
  };

  return (
    <section
      id="cta"
      className={`relative py-20 lg:py-32 overflow-hidden ${
        config.backgroundGradient
          ? 'bg-gradient-to-br from-primary/5 via-background to-accent/5'
          : 'bg-background'
      }`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <div className="mb-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {config.stats.map((stat, idx) => (
              <Card
                key={idx}
                className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3 text-primary">{getIcon(stat.icon)}</div>
                  <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              onClick={handlePrimaryClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight
                className={`ml-2 h-5 w-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
              />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-semibold transition-all duration-300"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm text-muted-foreground">
            {config.features.map((feature, idx) => (
              <div key={idx} className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                <span data-editable={`features[${idx}]`}>{feature}</span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <Card className="bg-card/30 backdrop-blur-sm border-border/50 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <blockquote className="text-foreground italic text-lg mb-4">
                "<span data-editable="testimonial">{config.testimonial}</span>"
              </blockquote>
              <cite className="text-muted-foreground font-medium">
                — <span data-editable="testimonialAuthor">{config.testimonialAuthor}</span>
              </cite>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl" />
    </section>
  );
}
