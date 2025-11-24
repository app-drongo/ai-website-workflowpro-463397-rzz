'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp, Clock, Users } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CASE_STUDIES = {
  title: 'Success Stories',
  subtitle: 'See how leading companies transformed their workflows with our automation platform',
  ctaText: 'View All Case Studies',
  ctaHref: '/case-studies',
  caseStudies: [
    {
      id: '1',
      company: 'TechCorp Solutions',
      industry: 'Software Development',
      title: 'Reduced deployment time by 85% with automated CI/CD workflows',
      description:
        'TechCorp streamlined their entire development pipeline, eliminating manual bottlenecks and accelerating time-to-market for critical features.',
      imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop',
      imageAlt: 'Modern office with developers working',
      metrics: [
        { label: 'Time Saved', value: '85%', icon: 'clock' },
        { label: 'Team Efficiency', value: '3x', icon: 'users' },
        { label: 'Revenue Growth', value: '40%', icon: 'trending' },
      ],
      tags: ['DevOps', 'CI/CD', 'Automation'],
    },
    {
      id: '2',
      company: 'FinanceFlow Inc',
      industry: 'Financial Services',
      title: 'Automated compliance reporting saves 200+ hours monthly',
      description:
        'FinanceFlow eliminated manual compliance processes, ensuring 100% accuracy while freeing up their team for strategic initiatives.',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      imageAlt: 'Financial data dashboard',
      metrics: [
        { label: 'Time Saved', value: '200hrs', icon: 'clock' },
        { label: 'Accuracy', value: '100%', icon: 'trending' },
        { label: 'Cost Reduction', value: '60%', icon: 'users' },
      ],
      tags: ['Compliance', 'Reporting', 'Finance'],
    },
    {
      id: '3',
      company: 'RetailMax',
      industry: 'E-commerce',
      title: 'Inventory management automation increased sales by 45%',
      description:
        'RetailMax transformed their supply chain with intelligent automation, preventing stockouts and optimizing inventory levels across all channels.',
      imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
      imageAlt: 'Modern warehouse with automated systems',
      metrics: [
        { label: 'Sales Growth', value: '45%', icon: 'trending' },
        { label: 'Stockout Reduction', value: '90%', icon: 'clock' },
        { label: 'Efficiency Gain', value: '2.5x', icon: 'users' },
      ],
      tags: ['Inventory', 'Supply Chain', 'E-commerce'],
    },
  ],
} as const;

type CaseStudiesProps = Partial<typeof DEFAULT_CASE_STUDIES>;

export default function Casestudies(props: CaseStudiesProps) {
  const config = { ...DEFAULT_CASE_STUDIES, ...props };
  const navigate = useSmartNavigation();
  const [selectedCase, setSelectedCase] = useState<string | null>(null);

  const handleCaseClick = (caseId: string) => {
    setSelectedCase(selectedCase === caseId ? null : caseId);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'clock':
        return <Clock className="h-4 w-4" />;
      case 'users':
        return <Users className="h-4 w-4" />;
      case 'trending':
        return <TrendingUp className="h-4 w-4" />;
      default:
        return <TrendingUp className="h-4 w-4" />;
    }
  };

  return (
    <section id="case-studies" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid gap-8 lg:gap-12 mb-16">
          {config.caseStudies.map((caseStudy, idx) => (
            <Card
              key={caseStudy.id}
              className={`bg-card text-card-foreground border-border transition-all duration-300 cursor-pointer hover:shadow-lg ${
                selectedCase === caseStudy.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => handleCaseClick(caseStudy.id)}
            >
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Image */}
                <div className="relative h-64 lg:h-full min-h-[300px]">
                  <Image
                    src={caseStudy.imageUrl}
                    alt={caseStudy.imageAlt}
                    fill
                    className="object-cover rounded-t-lg lg:rounded-l-lg lg:rounded-t-none"
                    data-editable-src={`caseStudies[${idx}].imageUrl`}
                  />
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-xl font-semibold">
                        <span data-editable={`caseStudies[${idx}].company`}>
                          {caseStudy.company}
                        </span>
                      </h3>
                      <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                        <span data-editable={`caseStudies[${idx}].industry`}>
                          {caseStudy.industry}
                        </span>
                      </Badge>
                    </div>
                    <h4 className="text-2xl font-bold mb-4">
                      <span data-editable={`caseStudies[${idx}].title`}>{caseStudy.title}</span>
                    </h4>
                  </CardHeader>

                  <CardContent className="p-0">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      <span data-editable={`caseStudies[${idx}].description`}>
                        {caseStudy.description}
                      </span>
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {caseStudy.metrics.map((metric, metricIdx) => (
                        <div key={metricIdx} className="text-center">
                          <div className="flex items-center justify-center mb-2 text-primary">
                            {getIcon(metric.icon)}
                          </div>
                          <div className="text-2xl font-bold text-primary">
                            <span data-editable={`caseStudies[${idx}].metrics[${metricIdx}].value`}>
                              {metric.value}
                            </span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            <span data-editable={`caseStudies[${idx}].metrics[${metricIdx}].label`}>
                              {metric.label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {caseStudy.tags.map((tag, tagIdx) => (
                        <Badge key={tagIdx} variant="outline" className="border-border">
                          <span data-editable={`caseStudies[${idx}].tags[${tagIdx}]`}>{tag}</span>
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCtaClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
