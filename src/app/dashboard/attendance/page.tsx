'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

export default function PaymentDetailsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handlePayment = () => {
    toast({
      title: 'Payment Successful',
      description: 'Redirecting to the admin creation panel...',
    });
    router.push('/create-admin');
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
          Payment Details
        </h1>
        <div className="size-12 shrink-0" />
      </div>

      {/* Steps */}
      <div className="flex w-full flex-row items-center justify-center gap-3 py-4">
        <div className="flex flex-col items-center gap-1">
          <div className="h-2 w-8 rounded-full bg-primary" />
          <span className="text-xs font-medium text-primary">Details</span>
        </div>
        <div className="h-px w-6 bg-border" />
        <div className="flex flex-col items-center gap-1">
          <div className="h-2 w-8 rounded-full bg-primary" />
          <span className="text-xs font-medium text-primary">Payment</span>
        </div>
        <div className="h-px w-6 bg-border" />
        <div className="flex flex-col items-center gap-1">
          <div className="h-2 w-8 rounded-full bg-muted" />
          <span className="text-xs font-medium text-muted-foreground">Confirmation</span>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="px-4 pt-4 pb-2">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
          <button className="flex items-center justify-center gap-2 rounded-lg bg-background py-3 text-sm font-semibold text-primary shadow">
            <span className="material-symbols-outlined text-base">credit_card</span>
            Card
          </button>
          <button className="flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-muted-foreground">
            <span className="material-symbols-outlined text-base">qr_code_2</span>
            QR Code
          </button>
        </div>
      </div>

      {/* Card Preview */}
      <div className="px-4 py-3">
        <div className="w-full aspect-[1.586/1] rounded-xl bg-gradient-to-br from-primary to-blue-400 p-5 text-white flex flex-col justify-between shadow-lg">
          <div className="flex justify-between items-start">
            <div className="w-12 h-8 bg-yellow-400/80 rounded-md" />
            <img
              className="h-8"
              alt="Visa Logo"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBspCkBlOzxDfEcn1unNDnpN7_1zsiR3wpBNCLSe4F_YXJEwE5YcKW0q2Y5-W0O9HJrXGGBLZlrKrRPICH3ha6U6_wi2OVDiFsDuNfxIdi_tCMlndEQqR6FSzSfzwq42QPehw8NxaQJeucbR"
            />
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-xl tracking-widest">0000 0000 0000 0000</p>
            <div className="flex justify-between items-end text-sm uppercase">
              <span>Name on Card</span>
              <span>MM/YY</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Form */}
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold px-4 pb-1">Enter Card Details</h2>
        <div className="flex flex-col space-y-4 p-4">
          <label className="flex flex-col">
            <p className="text-sm pb-2 text-muted-foreground">Card Number</p>
            <div className="relative w-full">
              <input
                className="form-input w-full rounded-lg border border-input bg-background h-14 p-4 shadow-sm focus:ring-primary/50"
                placeholder="0000 0000 0000 0000"
                defaultValue="4567 8912 3456 7890"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <span className="material-symbols-outlined text-green-500">check_circle</span>
              </div>
            </div>
          </label>

          <label className="flex flex-col">
            <p className="text-sm pb-2 text-muted-foreground">Name on Card</p>
            <input
              className="form-input w-full rounded-lg border border-input bg-background h-14 p-4 shadow-sm"
              placeholder="John Doe"
            />
          </label>

          <div className="flex w-full gap-4">
            <label className="flex flex-col flex-1">
              <p className="text-sm pb-2 text-muted-foreground">Expiry Date</p>
              <input
                className="form-input w-full rounded-lg border border-input bg-background h-14 p-4 shadow-sm"
                placeholder="MM/YY"
              />
            </label>

            <label className="flex flex-col flex-1">
              <p className="text-sm pb-2 flex items-center gap-1 text-muted-foreground">
                CVV <span className="material-symbols-outlined text-xs text-gray-400">help</span>
              </p>
              <input
                type="password"
                className="form-input w-full rounded-lg border border-input bg-background h-14 p-4 shadow-sm"
                placeholder="•••"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-6 space-y-4 bg-background/50 border-t border-border mt-auto">
        <div className="flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-muted-foreground text-base">lock</span>
          <p className="text-xs text-muted-foreground font-medium">Secured by Stripe</p>
        </div>
        <Button onClick={handlePayment} className="w-full h-14 rounded-xl text-base font-bold shadow-md" size="lg">
          Pay $299.00
        </Button>
      </div>
    </div>
  );
}
