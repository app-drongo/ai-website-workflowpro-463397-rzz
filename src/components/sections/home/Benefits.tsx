'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Zap, TrendingUp, Shield, Clock, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_BENEFITS = {
  title: 'Why Choose Our Workflow Automation',
  subtitle:
    'Transform your business operations with intelligent automation that delivers measurable results',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  benefits: [
    {
      icon: 'Zap',
      title: '80% Faster Processing',
      description: 'Automate repetitive tasks and reduce manual processing time by up to 80%',
      metric: '80%',
      metricLabel: 'Time Saved',
    },
    {
      icon: 'TrendingUp',
      title: '300% ROI Increase',
      description:
        'Maximize your return on investment with streamlined workflows and reduced operational costs',
      metric: '300%',
      metricLabel: 'ROI Boost',
    },
    {
      icon: 'Shield',
      title: '99.9% Reliability',
      description:
        'Enterprise-grade security and reliability ensure your workflows run smoothly 24/7',
      metric: '99.9%',
      metricLabel: 'Uptime',
    },
  ],
  features: [
    'No-code workflow builder',
    'Real-time analytics dashboard',
    'Enterprise security compliance',
  ],
} as const;

type BenefitsProps = Partial<typeof DEFAULT_BENEFITS>;

export default function Benefits(props: BenefitsProps) {
  const config = { ...DEFAULT_BENEFITS, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Zap: Zap,
      TrendingUp: TrendingUp,
      Shield: Shield,
      Clock: Clock,
      Users: Users,
      CheckCircle: CheckCircle,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="benefits" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.benefits.map((benefit, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div data-editable={`benefits[${idx}].icon`}>{getIcon(benefit.icon)}</div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`benefits[${idx}].metric`}>{benefit.metric}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`benefits[${idx}].title`}>{benefit.title}</span>
                </h3>

                <p className="text-muted-foreground mb-4">
                  <span data-editable={`benefits[${idx}].description`}>{benefit.description}</span>
                </p>

                <div className="text-sm text-primary font-medium">
                  <span data-editable={`benefits[${idx}].metricLabel`}>{benefit.metricLabel}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features List */}
        <div className="bg-muted text-muted-foreground rounded-lg p-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground" data-editable={`features[${idx}]`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
