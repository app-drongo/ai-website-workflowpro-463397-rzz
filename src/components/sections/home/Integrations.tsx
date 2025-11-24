'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Clock, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_INTEGRATIONS = {
  title: 'Seamless Integrations',
  subtitle: 'Connect your favorite tools and automate workflows across your entire tech stack',
  description:
    'Our platform integrates with 500+ popular business applications, enabling you to create powerful automation workflows without writing a single line of code.',
  ctaText: 'View All Integrations',
  ctaHref: '/integrations',
  secondaryCtaText: 'Start Free Trial',
  secondaryCtaHref: '/signup',
  features: [
    '500+ pre-built integrations',
    'Real-time data synchronization',
    'Enterprise-grade security',
  ],
  integrations: [
    {
      name: 'Slack',
      category: 'Communication',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center',
      description: 'Automate notifications and team updates',
    },
    {
      name: 'Salesforce',
      category: 'CRM',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=64&h=64&fit=crop&crop=center',
      description: 'Sync leads and customer data automatically',
    },
    {
      name: 'Google Workspace',
      category: 'Productivity',
      logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=64&h=64&fit=crop&crop=center',
      description: 'Streamline document and calendar workflows',
    },
  ],
  stats: [
    { icon: 'Zap', value: '500+', label: 'Integrations' },
    { icon: 'Shield', value: '99.9%', label: 'Uptime' },
    { icon: 'Clock', value: '< 5min', label: 'Setup Time' },
  ],
} as const;

type IntegrationsProps = Partial<typeof DEFAULT_INTEGRATIONS>;

export default function Integrations(props: IntegrationsProps) {
  const config = { ...DEFAULT_INTEGRATIONS, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="h-6 w-6" />;
      case 'Shield':
        return <Shield className="h-6 w-6" />;
      case 'Clock':
        return <Clock className="h-6 w-6" />;
      default:
        return <Zap className="h-6 w-6" />;
    }
  };

  return (
    <section id="integrations" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground mb-8">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {config.features.map((feature, idx) => (
              <Badge key={idx} variant="secondary" className="text-sm px-4 py-2">
                <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                <span data-editable={`features[${idx}]`}>{feature}</span>
              </Badge>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
          {config.stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                {getIcon(stat.icon)}
              </div>
              <div className="text-3xl font-bold mb-2">
                <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
              </div>
              <div className="text-muted-foreground">
                <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Integration Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.integrations.map((integration, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={integration.logo}
                      alt={`${integration.name} logo`}
                      fill
                      className="object-cover"
                      data-editable-src={`integrations[${idx}].logo`}
                    />
                  </div>
                  <div>
                    <CardTitle className="text-lg">
                      <span data-editable={`integrations[${idx}].name`}>{integration.name}</span>
                    </CardTitle>
                    <Badge variant="outline" className="text-xs">
                      <span data-editable={`integrations[${idx}].category`}>
                        {integration.category}
                      </span>
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  <span data-editable={`integrations[${idx}].description`}>
                    {integration.description}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
