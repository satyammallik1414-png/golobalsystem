
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function SubscriptionPlansPage() {
  const plans = [
    {
      title: '7-Day Free Trial',
      price: 'Free',
      period: 'for 7 days',
      description: 'Then $9.99/month. Cancel anytime.',
      features: ['Access to all courses', 'Downloadable resources'],
      buttonText: 'Start Free Trial',
      primary: true,
    },
    {
      title: '3-Day Pass',
      price: '$1.99',
      period: '/ 3 days',
      features: ['Access to all courses', 'Downloadable resources', 'Cancel anytime'],
      buttonText: 'Get Access',
    },
    {
      title: 'Monthly',
      price: '$9.99',
      period: '/ month',
      features: [
        'Access to all courses',
        'Downloadable resources',
        'Cancel anytime',
        'Priority support',
      ],
      buttonText: 'Choose Monthly',
    },
    {
      title: 'Annual',
      price: '$69.99',
      period: '/ year',
      features: [
        'Access to all courses',
        'Downloadable resources',
        'Cancel anytime',
        'Priority support',
        'Exclusive content',
      ],
      buttonText: 'Go Annual',
      popular: true,
      save: 'Save 40%',
    },
  ];

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <header className="flex items-center justify-between space-y-2">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Unlock Full Access</h1>
            <p className="text-muted-foreground mt-2">
            Unlock unlimited access to all courses and resources.
            </p>
        </div>
      </header>

      <main>
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <Card key={plan.title} className={`flex flex-col ${plan.primary || plan.popular ? 'border-primary' : ''}`}>
              <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="text-xl">{plan.title}</CardTitle>
                    {plan.popular && (
                        <div className="bg-orange-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Most Popular
                        </div>
                    )}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                {plan.description && <p className="text-sm text-muted-foreground">{plan.description}</p>}
                {plan.save && <p className="text-sm font-medium text-green-500">{plan.save}</p>}
              </CardHeader>
              <CardContent className="flex-grow space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.primary || plan.popular ? 'default' : 'secondary'}>
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </section>
        <footer className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            Your payment is secure. All plans auto-renew, but you can cancel anytime.
          </p>
        </footer>
      </main>
    </div>
  );
}
