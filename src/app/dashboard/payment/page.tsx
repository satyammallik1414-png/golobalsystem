
'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function QRPaymentView({ price, onPayment }: { price: number, onPayment: () => void }) {
  return (
    <main className="flex-1 p-4 flex flex-col justify-between">
      <div className="flex flex-col items-center">
        <div className="w-full max-w-sm flex flex-col items-center p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/20 shadow-xl">
          <p className="text-sm font-medium text-muted-foreground">Total Due</p>
          <p className="text-5xl font-extrabold text-foreground my-1">{price > 0 ? `₹${price.toLocaleString('en-IN')}` : 'Free'}</p>
          <p className="text-sm text-muted-foreground">to CampusConnect</p>

          {price > 0 && (
            <>
            <div className="relative mt-6">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-cyan-400 rounded-2xl blur-lg opacity-50"></div>
                <div className="relative bg-white p-4 rounded-2xl border border-white/50">
                <img
                    className="w-full max-w-[200px] aspect-square rounded-lg"
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=campusconnect@example&pn=CampusConnect&am=${price.toFixed(2)}&cu=INR`}
                    alt="QR Code"
                    data-ai-hint="qr code"
                />
                </div>
            </div>

            <div className="mt-6 text-center">
                <p className="text-primary text-sm font-semibold">Code expires in 14:59</p>
            </div>
            </>
          )}
        </div>

        {price > 0 && (
            <div className="mt-8 text-center px-4">
            <h2 className="text-base font-bold text-foreground">How to Pay</h2>
            <p className="text-sm text-muted-foreground mt-1">Scan this QR code with your banking or payment app.</p>
            </div>
        )}
      </div>

      <div className="pb-4 pt-6 space-y-4">
        <Button onClick={onPayment} className="w-full h-14 rounded-xl text-base font-bold shadow-md" size="lg">
          {price > 0 ? `Simulate Successful Payment of ₹${price.toLocaleString('en-IN')}` : 'Complete Free Trial'}
        </Button>
        <div className="text-center">
          <a className="text-primary text-sm font-medium" href="#">Need Help?</a>
        </div>
      </div>
    </main>
  );
}

function PaymentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const priceParam = searchParams.get('price');
  const price = priceParam ? parseFloat(priceParam) : 0;
  
  const { toast } = useToast();
  
  const handlePayment = () => {
    toast({
      title: price > 0 ? 'Payment Successful' : 'Trial Started',
      description: 'Redirecting to the admin creation page...',
    });
    setTimeout(() => router.push('/create-admin'), 1500);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background overflow-x-hidden font-sans">
      {/* Header */}
      <div className="flex items-center p-4 pb-2 justify-between">
        <div className="flex size-12 shrink-0 items-center justify-center">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <span className="material-symbols-outlined">arrow_back</span>
          </Button>
        </div>
        <h1 className="text-lg font-bold flex-1 text-center">
          Scan & Pay
        </h1>
        <div className="size-12 shrink-0" />
      </div>
      
      <QRPaymentView price={price} onPayment={handlePayment} />

    </div>
  );
}

export default function PaymentPage() {
    return (
        <Suspense fallback={<div>Loading payment options...</div>}>
            <PaymentPageContent />
        </Suspense>
    )
}
