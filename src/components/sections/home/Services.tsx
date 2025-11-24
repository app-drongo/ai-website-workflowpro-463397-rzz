'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Workflow, BarChart3, Shield, Clock, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES = {
  title: 'Comprehensive Workflow Automation Services',
  subtitle:
    'Transform your business operations with our cutting-edge automation solutions designed for modern enterprises',
  ctaText: 'Get Started Today',
  ctaHref: '/contact',
  services: [
    {
      id: 'process-automation',
      icon: 'Workflow',
      title: 'Process Automation',
      description:
        'Streamline repetitive tasks and complex workflows with intelligent automation that adapts to your business needs.',
      features: ['Custom workflow design', 'API integrations', 'Real-time monitoring'],
      price: 'Starting at $299/month',
    },
    {
      id: 'data-analytics',
      icon: 'BarChart3',
      title: 'Analytics & Insights',
      description:
        'Gain actionable insights from your automated processes with advanced analytics and comprehensive reporting.',
      features: ['Performance dashboards', 'Custom reports', 'Predictive analytics'],
      price: 'Starting at $199/month',
    },
    {
      id: 'enterprise-security',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Ensure your automated workflows are secure with enterprise-grade security features and compliance tools.',
      features: ['End-to-end encryption', 'Compliance monitoring', 'Access controls'],
      price: 'Starting at $399/month',
    },
  ],
  benefits: [
    {
      icon: 'Clock',
      title: 'Save Time',
      description: 'Reduce manual work by up to 80%',
    },
    {
      icon: 'Zap',
      title: 'Boost Efficiency',
      description: 'Accelerate processes 10x faster',
    },
    {
      icon: 'Users',
      title: 'Scale Teams',
      description: 'Support unlimited team growth',
    },
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Workflow,
      BarChart3,
      Shield,
      Clock,
      Zap,
      Users,
    };
    const IconComponent = icons[iconName as keyof typeof icons];
    return IconComponent ? <IconComponent className="h-8 w-8" /> : <Workflow className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="services" className="bg-background text-foreground py-20">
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
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-20">
          {config.services.map((service, idx) => (
            <Card
              key={service.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    {getIcon(service.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`services[${idx}].price`}>{service.price}</span>
                  </Badge>
                </div>
                <CardTitle className="text-xl">
                  <span data-editable={`services[${idx}].title`}>{service.title}</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  <span data-editable={`services[${idx}].description`}>{service.description}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                      <span data-editable={`services[${idx}].features[${featureIdx}]`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-muted text-muted-foreground rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-foreground text-center mb-12">
            Why Choose Our Automation Platform?
          </h3>
          <div className="grid gap-8 md:grid-cols-3">
            {config.benefits.map((benefit, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex p-4 bg-primary/10 text-primary rounded-full mb-4">
                  {getIcon(benefit.icon)}
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  <span data-editable={`benefits[${idx}].title`}>{benefit.title}</span>
                </h4>
                <p className="text-sm">
                  <span data-editable={`benefits[${idx}].description`}>{benefit.description}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
