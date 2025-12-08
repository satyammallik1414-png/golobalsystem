
'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function CardPaymentView({ onPayment, price }: { onPayment: () => void, price: number }) {
  return (
    <>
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
        <Button onClick={onPayment} className="w-full h-14 rounded-xl text-base font-bold shadow-md" size="lg">
          {price > 0 ? `Pay $${price.toFixed(2)}` : 'Complete Free Trial'}
        </Button>
      </div>
    </>
  );
}

function QRPaymentView({ price }: { price: number }) {
  return (
    <main className="flex-1 p-4 flex flex-col justify-between">
      <div className="flex flex-col items-center">
        <div className="w-full max-w-sm flex flex-col items-center p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/20 shadow-xl">
          <p className="text-sm font-medium text-muted-foreground">Total Due</p>
          <p className="text-5xl font-extrabold text-foreground my-1">{price > 0 ? `$${price.toFixed(2)}` : 'Free'}</p>
          <p className="text-sm text-muted-foreground">to CampusConnect</p>

          {price > 0 && (
            <>
            <div className="relative mt-6">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-cyan-400 rounded-2xl blur-lg opacity-50"></div>
                <div className="relative bg-white p-4 rounded-2xl border border-white/50">
                <img
                    className="w-full max-w-[200px] aspect-square rounded-lg"
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=campusconnect@example&am=${price.toFixed(2)}`}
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
        {price > 0 && (
            <Button className="w-full max-w-[480px] mx-auto flex items-center justify-center rounded-full h-14 px-5 bg-primary text-white gap-2.5 text-base font-bold shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-white text-xl">download</span>
            Save QR Code
            </Button>
        )}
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
  const [view, setView] = useState<'card' | 'qr'>('card');
  const [step, setStep] = useState<'details' | 'payment' | 'confirmation'>('payment');

  const handlePayment = () => {
    toast({
      title: price > 0 ? 'Payment Successful' : 'Trial Started',
      description: 'Redirecting to the admin creation panel...',
    });
    setStep('confirmation');
    setTimeout(() => router.push('/create-admin'), 1500);
  };

  const steps = [
    { id: 'details', label: 'Details' },
    { id: 'payment', label: 'Payment' },
    { id: 'confirmation', label: 'Confirmation' },
  ];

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
          {view === 'card' ? 'Payment Details' : 'Scan & Pay'}
        </h1>
        <div className="size-12 shrink-0" />
      </div>

      {/* Steps (only for card view) */}
      {view === 'card' && (
        <div className="flex w-full flex-row items-center justify-center gap-3 py-4">
          {steps.map((s, index) => (
            <React.Fragment key={s.id}>
              <button onClick={() => setStep(s.id as any)} className="flex flex-col items-center gap-1 cursor-pointer">
                <div className={cn("h-2 w-8 rounded-full", step === s.id ? 'bg-primary' : 'bg-muted')} />
                <span className={cn("text-xs font-medium", step === s.id ? 'text-primary' : 'text-muted-foreground')}>
                  {s.label}
                </span>
              </button>
              {index < steps.length - 1 && <div className="h-px w-6 bg-border" />}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Tab Switcher */}
      <div className="px-4 pt-4 pb-2">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
          <button
            onClick={() => setView('card')}
            className={cn(
              'flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition-all',
              view === 'card' ? 'bg-background text-primary shadow' : 'text-muted-foreground'
            )}
          >
            <span className="material-symbols-outlined text-base">credit_card</span>
            Card
          </button>
          <button
            onClick={() => setView('qr')}
            className={cn(
              'flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition-all',
              view === 'qr' ? 'bg-background text-primary shadow' : 'text-muted-foreground'
            )}
          >
            <span className="material-symbols-outlined text-base">qr_code_2</span>
            QR Code
          </button>
        </div>
      </div>
      
      {view === 'card' ? <CardPaymentView onPayment={handlePayment} price={price} /> : <QRPaymentView price={price} />}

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
