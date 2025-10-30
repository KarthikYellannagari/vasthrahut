
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import Link from 'next/link';

const faqItems = [
  {
    question: 'How can I track my order?',
    answer:
      'Once your order is shipped, you’ll receive a tracking link via email and SMS. You can also track it in your Vasthrahut account under “My Orders”.',
  },
  {
    question: 'Do you offer international shipping?',
    answer:
      'Yes, Vasthrahut delivers worldwide! Delivery time varies based on your location.',
  },
  {
    question: 'Can I change my shipping address after placing an order?',
    answer:
      'Yes, but only within 2 hours of placing the order. Contact Vasthra AI support for quick updates.',
  },
  {
    question: 'How do I cancel an order?',
    answer:
      'Go to your order summary and click “Cancel”. If shipped, you can still request a return after delivery.',
  },
  {
    question: 'Are your clothes true to size?',
    answer:
      'All our products follow standard Indian sizing. We also include a size guide on every product page.',
  },
];

export default function FAQPage() {
  return (
    <div className="fabric-bg min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-foreground/80 hover:text-foreground">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-foreground">FAQs</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions? We've got answers.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card/50 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl"
              >
                <AccordionTrigger className="p-6 text-lg font-medium text-left hover:no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-t-2xl [&[data-state=open]]:border-b [&[data-state=open]]:border-white/20">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="p-6 pt-0 text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-16">
          <Button asChild variant="outline" className="bg-transparent backdrop-blur-sm hover:bg-foreground/10 transition-all duration-300 group">
            <Link href="/">
              <Home className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
