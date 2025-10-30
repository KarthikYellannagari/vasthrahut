
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {

  return (
    <div className="container py-12 text-center">
      <Card className="max-w-md mx-auto">
        <CardContent className="p-8">
          <CheckCircle className="mx-auto h-20 w-20 text-green-500" />
          <h1 className="mt-4 text-3xl font-bold tracking-tight">Order Confirmed!</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Thank you for your purchase. A confirmation email has been sent.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Continue Shopping</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
