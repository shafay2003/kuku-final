'use client';

import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <Card className="max-w-md text-center p-8">
      <CardHeader>
        <div className="mx-auto bg-green-100 rounded-full h-16 w-16 flex items-center justify-center">
          <CheckCircle2 className="h-10 w-10 text-green-600" />
        </div>
        <CardTitle className="text-3xl mt-4">Order Confirmed!</CardTitle>
        <CardDescription>Thank you for your purchase.</CardDescription>
      </CardHeader>
      <CardContent>
        {orderId ? (
          <p className="text-muted-foreground">
            Your order ID is <span className="font-medium text-foreground">{orderId}</span>. A
            confirmation email has been sent to you.
          </p>
        ) : (
          <p className="text-muted-foreground">
            Your order has been placed successfully. A confirmation email has been sent to you.
          </p>
        )}
        <div className="mt-8">
          <Link href="/shop">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-24 flex items-center justify-center">
      <Suspense fallback={<div>Loading...</div>}>
        <ConfirmationContent />
      </Suspense>
    </div>
  );
}
