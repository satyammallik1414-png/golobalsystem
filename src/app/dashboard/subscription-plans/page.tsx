
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const plans = [
    {
      title: 'Basic Admin',
      price: '$49',
      priceFrequency: '/month',
      description: 'Essential features for small teams.',
      features: [
        'Up to 5 HOD accounts',
        'Basic reporting',
        'Email support',
      ],
      isPopular: false,
    },
    {
      title: 'Pro Admin',
      price: '$99',
      priceFrequency: '/month',
      description: 'Advanced features for growing colleges.',
      features: [
        'Up to 20 HOD accounts',
        'Advanced reporting and analytics',
        'Priority email support',
        'Data management tools',
      ],
      isPopular: true,
    },
    {
      title: 'Enterprise',
      price: 'Custom',
      priceFrequency: '',
      description: 'Complete solution for large institutions.',
      features: [
        'Unlimited HOD accounts',
        'Custom integrations',
        'Dedicated account manager',
        '24/7 phone support',
      ],
      isPopular: false,
    },
  ];

export default function SubscriptionPlansPage() {
    const router = useRouter();

    const handleGetAccess = () => {
        router.push('/dashboard/payment');
    };

    return (
        <div className="flex-1 space-y-8 p-4 md:p-8">
            <header className="text-center">
                <h1 className="text-4xl font-bold tracking-tight">Subscription Plans</h1>
                <p className="text-muted-foreground mt-2">
                    Choose the plan that's right for your institution.
                </p>
            </header>

            <main className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
                <Card key={plan.title} className={`flex flex-col ${plan.isPopular ? 'border-2 border-primary shadow-lg' : ''}`}>
                    {plan.isPopular && (
                        <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold">
                            Most Popular
                        </div>
                    )}
                    <CardHeader className="items-center">
                        <CardTitle className="text-2xl">{plan.title}</CardTitle>
                        <CardDescription>{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-6 text-center">
                        <div className="flex justify-center items-baseline">
                            <span className="text-5xl font-bold">{plan.price}</span>
                             {plan.priceFrequency && <span className="text-muted-foreground">{plan.priceFrequency}</span>}
                        </div>
                        <ul className="space-y-3 text-left">
                            {plan.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500" />
                                <span className="text-muted-foreground">{feature}</span>
                            </li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button 
                            onClick={handleGetAccess} 
                            className="w-full" 
                            variant={plan.isPopular ? 'default' : 'outline'}
                        >
                            Get Access
                        </Button>
                    </CardFooter>
                </Card>
            ))}
            </main>
        </div>
    );
}

