'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, Zap, Clock, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_STATS = {
  title: 'Transforming Workflows Across Industries',
  subtitle: 'Join thousands of companies automating their processes with our AI-powered platform',
  ctaText: 'Start Your Automation Journey',
  ctaHref: '/get-started',
  stats: [
    {
      id: '1',
      value: '10,000+',
      label: 'Workflows Automated',
      description: 'Active automation processes running daily',
      icon: 'zap',
      trend: '+127%',
    },
    {
      id: '2',
      value: '2.5M+',
      label: 'Tasks Completed',
      description: 'Manual tasks eliminated this month',
      icon: 'trending-up',
      trend: '+89%',
    },
    {
      id: '3',
      value: '500+',
      label: 'Enterprise Clients',
      description: 'Companies trusting our platform',
      icon: 'users',
      trend: '+156%',
    },
    {
      id: '4',
      value: '99.9%',
      label: 'Uptime Guarantee',
      description: 'Reliable automation you can count on',
      icon: 'clock',
      trend: 'Stable',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('stats');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const getIcon = (iconName: string) => {
    const iconMap = {
      zap: Zap,
      'trending-up': TrendingUp,
      users: Users,
      clock: Clock,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Zap;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="stats" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {config.stats.map((stat, idx) => (
            <Card
              key={stat.id}
              className={`bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-500 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                {/* Icon */}
                <div className="bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  {getIcon(stat.icon)}
                </div>

                {/* Value */}
                <div className="mb-2">
                  <span
                    className="text-3xl lg:text-4xl font-bold text-foreground"
                    data-editable={`stats[${idx}].value`}
                  >
                    {stat.value}
                  </span>
                  <div className="text-sm text-accent font-medium mt-1">
                    <span data-editable={`stats[${idx}].trend`}>{stat.trend}</span>
                  </div>
                </div>

                {/* Label */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                  <span data-editable={`stats[${idx}].description`}>{stat.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="bg-muted/50 text-muted-foreground rounded-lg p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Live Monitoring</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">24/7 Support</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">Growing Fast</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
