'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, Clock, Users } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Get Started with Workflow Automation',
  subtitle:
    'Ready to transform your business processes? Our team is here to help you implement the perfect automation solution.',
  formTitle: 'Contact Our Experts',
  formSubtitle: "Tell us about your workflow challenges and we'll design a custom solution",
  nameLabel: 'Full Name',
  namePlaceholder: 'Enter your full name',
  emailLabel: 'Business Email',
  emailPlaceholder: 'your.email@company.com',
  companyLabel: 'Company Name',
  companyPlaceholder: 'Your company name',
  messageLabel: 'Describe Your Workflow Challenges',
  messagePlaceholder: 'Tell us about your current processes, pain points, and automation goals...',
  submitText: 'Schedule Free Consultation',
  successMessage: "Thank you! We'll contact you within 24 hours to discuss your automation needs.",
  contactMethods: [
    {
      icon: 'Mail',
      title: 'Email Us',
      value: 'hello@workflowpro.com',
      description: 'Get a response within 2 hours',
    },
    {
      icon: 'Phone',
      title: 'Call Us',
      value: '+1 (555) 123-4567',
      description: 'Mon-Fri, 9AM-6PM EST',
    },
    {
      icon: 'MapPin',
      title: 'Visit Us',
      value: 'San Francisco, CA',
      description: 'Schedule an in-person meeting',
    },
  ],
  stats: [
    {
      icon: 'Users',
      value: '500+',
      label: 'Companies Automated',
    },
    {
      icon: 'Clock',
      value: '40%',
      label: 'Average Time Saved',
    },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const getIcon = (iconName: string) => {
    const icons = { Mail, Phone, MapPin, Users, Clock };
    const IconComponent = icons[iconName as keyof typeof icons];
    return IconComponent ? <IconComponent className="h-6 w-6" /> : null;
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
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

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardContent className="p-8">
              {!isSubmitted ? (
                <>
                  <div className="mb-8">
                    <h3 className="text-2xl font-semibold mb-2">
                      <span data-editable="formTitle">{config.formTitle}</span>
                    </h3>
                    <p className="text-muted-foreground">
                      <span data-editable="formSubtitle">{config.formSubtitle}</span>
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    data-form-id="692428d9cac198d53e6de602"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">
                          <span data-editable="nameLabel">{config.nameLabel}</span>
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder={config.namePlaceholder}
                          value={formData.name}
                          onChange={e => handleInputChange('name', e.target.value)}
                          required
                          className="bg-background border-border"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">
                          <span data-editable="emailLabel">{config.emailLabel}</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder={config.emailPlaceholder}
                          value={formData.email}
                          onChange={e => handleInputChange('email', e.target.value)}
                          required
                          className="bg-background border-border"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">
                        <span data-editable="companyLabel">{config.companyLabel}</span>
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        placeholder={config.companyPlaceholder}
                        value={formData.company}
                        onChange={e => handleInputChange('company', e.target.value)}
                        required
                        className="bg-background border-border"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">
                        <span data-editable="messageLabel">{config.messageLabel}</span>
                      </Label>
                      <Textarea
                        id="message"
                        placeholder={config.messagePlaceholder}
                        value={formData.message}
                        onChange={e => handleInputChange('message', e.target.value)}
                        required
                        rows={4}
                        className="bg-background border-border resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                          Sending...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Send className="h-4 w-4" />
                          <span data-editable="submitText">{config.submitText}</span>
                        </div>
                      )}
                    </Button>
                  </form>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="h-8 w-8" />
                  </div>
                  <p className="text-lg font-medium">
                    <span data-editable="successMessage">{config.successMessage}</span>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="space-y-6">
              {config.contactMethods.map((method, idx) => (
                <Card key={idx} className="bg-muted/50 border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        {getIcon(method.icon)}
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">
                          <span data-editable={`contactMethods[${idx}].title`}>{method.title}</span>
                        </h4>
                        <p className="text-foreground font-medium">
                          <span data-editable={`contactMethods[${idx}].value`}>{method.value}</span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <span data-editable={`contactMethods[${idx}].description`}>
                            {method.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Stats */}
            <div className="grid gap-6 sm:grid-cols-2">
              {config.stats.map((stat, idx) => (
                <Card key={idx} className="bg-primary text-primary-foreground">
                  <CardContent className="p-6 text-center">
                    <div className="h-12 w-12 bg-primary-foreground/10 text-primary-foreground rounded-lg flex items-center justify-center mx-auto mb-3">
                      {getIcon(stat.icon)}
                    </div>
                    <div className="text-2xl font-bold mb-1">
                      <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                    </div>
                    <div className="text-sm text-primary-foreground/80">
                      <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
