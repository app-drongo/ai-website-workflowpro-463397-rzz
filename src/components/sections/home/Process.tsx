'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Zap, Settings, BarChart3 } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROCESS = {
  title: 'How Our Workflow Automation Works',
  subtitle: 'Transform your business operations in three simple steps',
  description:
    'Our intelligent automation platform streamlines your workflows, eliminates manual bottlenecks, and accelerates your business growth with enterprise-grade reliability.',
  ctaText: 'Start Automating Today',
  ctaHref: '/get-started',
  steps: [
    {
      number: '01',
      title: 'Connect & Configure',
      description:
        'Seamlessly integrate your existing tools and systems. Our platform connects with 500+ applications through pre-built connectors and APIs.',
      icon: 'Settings',
      features: ['No-code integration', 'Real-time sync', 'Secure connections'],
    },
    {
      number: '02',
      title: 'Design & Deploy',
      description:
        'Build powerful automation workflows using our visual drag-and-drop interface. Deploy instantly with zero downtime.',
      icon: 'Zap',
      features: ['Visual workflow builder', 'Instant deployment', 'Version control'],
    },
    {
      number: '03',
      title: 'Monitor & Optimize',
      description:
        'Track performance with real-time analytics and continuously optimize your workflows for maximum efficiency.',
      icon: 'BarChart3',
      features: ['Real-time monitoring', 'Performance insights', 'Auto-optimization'],
    },
  ],
  benefits: [
    '95% reduction in manual tasks',
    '10x faster process execution',
    '99.9% uptime guarantee',
  ],
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Settings: Settings,
      Zap: Zap,
      BarChart3: BarChart3,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Settings;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="process" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 lg:gap-12 mb-16">
          {config.steps.map((step, idx) => (
            <div key={idx} className="relative">
              {/* Connector Line */}
              {idx < config.steps.length - 1 && (
                <div className="hidden lg:block absolute left-1/2 top-full w-px h-12 bg-border transform -translate-x-1/2 mt-8" />
              )}

              <Card className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8 lg:p-12">
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    {/* Content */}
                    <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className="flex items-center gap-4 mb-6">
                        <Badge
                          variant="outline"
                          className="text-2xl font-bold px-4 py-2 bg-primary text-primary-foreground"
                        >
                          <span data-editable={`steps[${idx}].number`}>{step.number}</span>
                        </Badge>
                        <div className="text-primary">{getIcon(step.icon)}</div>
                      </div>

                      <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                        <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                      </h3>

                      <p className="text-lg text-muted-foreground mb-6">
                        <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                      </p>

                      <ul className="space-y-3">
                        {step.features.map((feature, featureIdx) => (
                          <li key={featureIdx} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                            <span data-editable={`steps[${idx}].features[${featureIdx}]`}>
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Visual Element */}
                    <div className={idx % 2 === 1 ? 'lg:order-1' : ''}>
                      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12 text-center">
                        <div className="bg-primary text-primary-foreground rounded-full w-24 h-24 mx-auto flex items-center justify-center mb-4">
                          {getIcon(step.icon)}
                        </div>
                        <div className="text-6xl font-bold text-primary/20">
                          <span data-editable={`steps[${idx}].number`}>{step.number}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Benefits & CTA */}
        <div className="text-center bg-muted text-muted-foreground rounded-2xl p-8 lg:p-12">
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {config.benefits.map((benefit, idx) => (
              <div key={idx} className="bg-background text-foreground rounded-lg p-6">
                <div className="text-2xl font-bold text-primary mb-2">
                  <span data-editable={`benefits[${idx}]`}>{benefit}</span>
                </div>
              </div>
            ))}
          </div>

          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
