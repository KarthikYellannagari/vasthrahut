
'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Home, Truck, Box, RefreshCw, BadgePercent } from 'lucide-react';
import Link from 'next/link';

const sections = [
  {
    icon: Truck,
    title: 'Shipping',
    content: [
      'We offer free shipping across India for orders above ₹999.',
      'Standard delivery time: 3–6 business days (may vary for remote areas).',
    ],
  },
  {
    icon: BadgePercent,
    title: 'Express Delivery',
    content: ['Get your order in 1–2 days (available for select locations).'],
  },
  {
    icon: Box,
    title: 'Returns',
    content: [
      'If you’re not satisfied, return your item within 7 days of delivery.',
      'Ensure the product is unused and in original packaging.',
    ],
  },
  {
    icon: RefreshCw,
    title: 'Refunds & Exchange',
    content: [
      'Refunds will be processed within 3–5 business days after quality check.',
      'Exchange your product for a different size or color easily through Vasthra AI chat support.'
    ],
  },
];

export default function ShippingAndReturnsPage() {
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
              <BreadcrumbPage className="text-foreground">Shipping & Returns</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Shipping & Returns
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about our policies.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <section.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground list-disc pl-5">
                  {section.content.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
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
