'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FAQ = {
  title: 'Frequently Asked Questions',
  subtitle: 'Everything you need to know about our workflow automation platform',
  ctaText: 'Still have questions?',
  ctaButtonText: 'Contact Support',
  ctaHref: '/contact',
  faqs: [
    {
      id: '1',
      question: 'How does workflow automation reduce manual tasks?',
      answer:
        'Our platform automatically handles repetitive processes like data entry, file transfers, and notifications. By creating custom workflows, you can eliminate up to 80% of manual tasks, allowing your team to focus on strategic initiatives that drive business growth.',
    },
    {
      id: '2',
      question: 'What integrations are supported?',
      answer:
        'We support 500+ integrations including popular tools like Slack, Salesforce, Google Workspace, Microsoft 365, Zapier, and custom APIs. Our universal connector allows you to integrate virtually any system, ensuring seamless data flow across your entire tech stack.',
    },
    {
      id: '3',
      question: 'How quickly can I see ROI from automation?',
      answer:
        'Most customers see measurable ROI within 30-60 days. Our analytics dashboard tracks time saved, error reduction, and productivity gains. On average, businesses save 15-25 hours per employee per week and reduce operational costs by 40%.',
    },
    {
      id: '4',
      question: 'Is the platform secure for enterprise use?',
      answer:
        'Yes, we maintain enterprise-grade security with SOC 2 Type II compliance, end-to-end encryption, and role-based access controls. Your data is protected with bank-level security, and we offer on-premise deployment options for maximum control.',
    },
    {
      id: '5',
      question: 'Do I need technical skills to create workflows?',
      answer:
        'No coding required! Our drag-and-drop visual builder makes automation accessible to everyone. We also provide pre-built templates for common use cases, guided tutorials, and 24/7 support to help you get started quickly.',
    },
    {
      id: '6',
      question: 'What happens if a workflow fails?',
      answer:
        'Our platform includes intelligent error handling with automatic retries, fallback actions, and real-time alerts. Failed workflows are logged with detailed diagnostics, and our monitoring system ensures 99.9% uptime with instant notifications for any issues.',
    },
  ],
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const navigate = useSmartNavigation();
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const handleContactClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="faq" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-12">
          {config.faqs.map((faq, idx) => {
            const isOpen = openItems.has(faq.id);

            return (
              <Card key={faq.id} className="bg-card border-border">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left p-6 hover:bg-accent/50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg sm:text-xl font-semibold text-card-foreground pr-4">
                        <span data-editable={`faqs[${idx}].question`}>{faq.question}</span>
                      </h3>

                      <div className="flex-shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${faq.id}`}
                      className="px-6 pb-6 animate-in slide-in-from-top-2 duration-200"
                    >
                      <div className="pt-2 border-t border-border">
                        <p className="text-muted-foreground leading-relaxed">
                          <span data-editable={`faqs[${idx}].answer`}>{faq.answer}</span>
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-card-foreground">
                <span data-editable="ctaText">{config.ctaText}</span>
              </h3>

              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Our support team is here to help you optimize your workflows and maximize automation
                benefits.
              </p>

              <Button
                onClick={handleContactClick}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                <span data-editable="ctaButtonText">{config.ctaButtonText}</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
