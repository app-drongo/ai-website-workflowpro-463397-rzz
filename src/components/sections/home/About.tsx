'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Users, Target, Zap } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: 'About FlowForge',
  subtitle: 'Revolutionizing Business Automation',
  description:
    "We're on a mission to transform how businesses operate by making workflow automation accessible, intelligent, and effortless. Our cutting-edge platform eliminates bottlenecks and accelerates growth for companies of all sizes.",
  foundedYear: '2023',
  teamSize: '50+',
  customersServed: '10,000+',
  imageUrl:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&h=600&q=80',
  imageAlt: 'Team collaboration in modern office',
  values: [
    {
      icon: 'Target',
      title: 'Innovation First',
      description: "We push the boundaries of what's possible in workflow automation",
    },
    {
      icon: 'Users',
      title: 'Customer Success',
      description: "Your success is our success - we're committed to your growth",
    },
    {
      icon: 'Zap',
      title: 'Efficiency Focus',
      description: 'Every feature is designed to save you time and increase productivity',
    },
  ],
  achievements: [
    '99.9% uptime reliability',
    '500M+ workflows automated',
    'Industry-leading security',
  ],
  ctaText: 'Learn More About Our Mission',
  ctaHref: '/mission',
  secondaryCtaText: 'Meet Our Team',
  secondaryCtaHref: '/team',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target':
        return Target;
      case 'Users':
        return Users;
      case 'Zap':
        return Zap;
      default:
        return CheckCircle;
    }
  };

  const handlePrimaryCTA = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCTA = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-2">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
          {/* Image */}
          <div className="relative">
            <Image
              src={config.imageUrl}
              alt={config.imageAlt}
              data-editable-src="imageUrl"
              width={800}
              height={600}
              className="rounded-lg shadow-lg"
            />

            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -right-6 bg-card text-card-foreground p-6 rounded-lg shadow-lg border border-border">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">
                    <span data-editable="foundedYear">{config.foundedYear}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">Founded</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">
                    <span data-editable="teamSize">{config.teamSize}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">Team</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">
                    <span data-editable="customersServed">{config.customersServed}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">Customers</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Values */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Our Core Values</h3>
              {config.values.map((value, idx) => {
                const IconComponent = getIcon(value.icon);
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-2">
                        <span data-editable={`values[${idx}].title`}>{value.title}</span>
                      </h4>
                      <p className="text-muted-foreground">
                        <span data-editable={`values[${idx}].description`}>
                          {value.description}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Achievements */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Key Achievements</h3>
              <div className="space-y-3">
                {config.achievements.map((achievement, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">
                      <span data-editable={`achievements[${idx}]`}>{achievement}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4">Ready to Transform Your Business?</h3>
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Join thousands of companies already using our platform to automate their workflows and
              accelerate growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handlePrimaryCTA}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                variant="secondary"
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
              <Button
                onClick={handleSecondaryCTA}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                variant="outline"
                size="lg"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
