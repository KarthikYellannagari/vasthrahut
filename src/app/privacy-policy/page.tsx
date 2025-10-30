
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
import { Home, Lock, Shield, Cookie, Trash2, Database } from 'lucide-react';
import Link from 'next/link';

const policyPoints = [
  {
    icon: Database,
    title: 'Information We Collect',
    text: 'We collect only essential information (like name, address, and contact details) to process your orders securely.',
  },
  {
    icon: Lock,
    title: 'Payment Security',
    text: 'All payment data is encrypted and handled by trusted gateways. We do not store your card details.',
  },
  {
    icon: Shield,
    title: 'Data Sharing',
    text: 'We never sell or share your personal information with third parties for marketing purposes.',
  },
  {
    icon: Trash2,
    title: 'Data Deletion',
    text: 'You can request data deletion anytime through Vasthra AI support or your account settings.',
  },
  {
    icon: Cookie,
    title: 'Use of Cookies',
    text: 'Our cookies are used only to enhance your browsing and shopping experience, such as keeping items in your cart.',
  },
];

export default function PrivacyPolicyPage() {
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
              <BreadcrumbPage className="text-foreground">Privacy Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            At Vasthrahut, your privacy is our top priority.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {policyPoints.map((point, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl"
            >
              <CardHeader className="flex flex-row items-center gap-4">
                 <div className="bg-primary/10 p-3 rounded-full">
                    <point.icon className="h-6 w-6 text-primary" />
                 </div>
                <CardTitle>{point.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{point.text}</p>
              </CardContent>
            </Card>
          ))}
           <Card className="bg-card/50 backdrop-blur-lg border-white/20 rounded-2xl shadow-lg">
                <CardContent className="p-6">
                    <p className="text-center text-muted-foreground text-sm">
                        By using Vasthrahut, you agree to our privacy practices and terms of service.
                    </p>
                </CardContent>
            </Card>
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

