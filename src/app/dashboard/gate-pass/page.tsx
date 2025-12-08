
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CheckCircle, Ticket, CalendarDays, Moon } from 'lucide-react';
import Link from 'next/link';

export default function GatePassPage() {
  const passTypes = [
    {
      title: 'Day Pass',
      icon: CalendarDays,
      description: 'Request a pass for leaving the campus during the day. Valid until 8:00 PM.',
      features: [
        'Single day validity',
        'Standard approval time',
        'Valid for local travel',
      ],
      buttonText: 'Request Day Pass',
      primary: true,
    },
    {
      title: 'Late Night Pass',
      icon: Moon,
      description: 'Request a pass for staying out beyond the standard curfew. Requires special permission.',
      features: [
        'Extended time limit',
        'Requires HOD approval',
        'For special occasions',
      ],
      buttonText: 'Request Late Pass',
    },
    {
      title: 'Home Visit Pass',
      icon: Ticket,
      description: 'Request a pass for visiting home for one or more days.',
      features: [
        'Multi-day validity',
        'Requires parent consent',
        'Long-distance travel approved',
      ],
      buttonText: 'Request Home Pass',
      popular: true,
    },
  ];

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <header className="flex items-center justify-between space-y-2">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Request a Gate Pass</h1>
            <p className="text-muted-foreground mt-2">
            Choose the type of pass you need and submit your request.
            </p>
        </div>
      </header>

      <main>
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {passTypes.map((pass) => (
            <Card key={pass.title} className={`flex flex-col ${pass.primary || pass.popular ? 'border-primary' : ''}`}>
              <CardHeader>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <pass.icon className="h-6 w-6 text-primary" />
                        <CardTitle className="text-xl">{pass.title}</CardTitle>
                    </div>
                    {pass.popular && (
                        <div className="bg-orange-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Most Used
                        </div>
                    )}
                </div>
                <CardDescription>{pass.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-3">
                {pass.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={pass.primary || pass.popular ? 'default' : 'secondary'}>
                  {pass.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </section>
        <footer className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            All gate pass requests are subject to approval by the hostel warden and/or HOD.
          </p>
        </footer>
      </main>
    </div>
  );
}
