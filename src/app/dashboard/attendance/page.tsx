
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CheckCircle, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function SubscriptionPlansPage() {
  const allFeatures = [
    'Access to all courses',
    'Downloadable resources',
    'Cancel anytime',
    'Priority support',
    'Exclusive content',
  ];

  const plans = [
    {
      title: '7-Day Free Trial',
      price: 'Free',
      period: 'for 7 days',
      description: 'Then ₹799/month. Cancel anytime.',
      features: allFeatures,
      buttonText: 'Start Free Trial',
      primary: true,
      href: '/dashboard/admin-panel',
    },
    {
      title: '3-Day Pass',
      price: '₹159',
      period: '/ 3 days',
      features: allFeatures,
      buttonText: 'Get Access',
    },
    {
      title: 'Monthly',
      price: '₹799',
      period: '/ month',
      features: allFeatures,
      buttonText: 'Choose Monthly',
    },
    {
      title: 'Annual',
      price: '₹5,799',
      period: '/ year',
      features: allFeatures,
      buttonText: 'Go Annual',
      popular: true,
      save: 'Save 40%',
    },
  ];

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <PlayCircle className="h-6 w-6 text-primary" />
                    Tutorial Video
                </CardTitle>
                <CardDescription>
                    Watch this short video to learn more about the benefits of our subscription plans.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="aspect-video w-full overflow-hidden rounded-lg border">
                    <Image 
                        src="https://picsum.photos/seed/tutorial/1280/720"
                        width={1280}
                        height={720}
                        alt="Tutorial video placeholder"
                        className="w-full h-full object-cover"
                        data-ai-hint="tutorial video"
                    />
                </div>
            </CardContent>
        </Card>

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
                {plan.href ? (
                  <Link href={plan.href} className="w-full">
                    <Button className="w-full" variant={plan.primary || plan.popular ? 'default' : 'secondary'}>
                      {plan.buttonText}
                    </Button>
                  </Link>
                ) : (
                  <Button className="w-full" variant={plan.primary || plan.popular ? 'default' : 'secondary'}>
                    {plan.buttonText}
                  </Button>
                )}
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
