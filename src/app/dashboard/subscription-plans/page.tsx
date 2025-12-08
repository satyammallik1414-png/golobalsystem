
'use client';

import { useRouter } from 'next/navigation';
import React from "react";
import Image from 'next/image';
import { PlayCircle } from 'lucide-react';

function PlanCard({
  title,
  price,
  numericPrice,
  duration,
  description,
  features,
  buttonText,
  saveText,
  highlight,
  popularTag,
  buttonType,
  onClick,
}: {
  title: string;
  price: string;
  numericPrice: number;
  duration: string;
  description?: string;
  features: string[];
  buttonText: string;
  saveText?: string;
  highlight?: boolean;
  popularTag?: boolean;
  buttonType: 'primary' | 'secondary';
  onClick: (price: number) => void;
}) {
  return (
    <div
      className={`flex flex-1 flex-col gap-4 rounded-xl backdrop-blur-sm p-6 relative overflow-hidden ${
        highlight
          ? "border-2 border-primary bg-primary/10 dark:bg-primary/20"
          : "border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50"
      }`}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight">
            {title}
          </h3>
          {popularTag && (
            <span className="text-white text-xs font-medium rounded-full bg-orange-500 px-3 py-1">
              Most Popular
            </span>
          )}
        </div>
        <p className="flex items-baseline gap-1 text-slate-900 dark:text-white">
          <span className="text-4xl font-black tracking-[-0.033em]">
            {price}
          </span>
          <span className="text-base font-bold text-slate-700 dark:text-slate-300">
            {duration}
          </span>
        </p>
        {saveText && (
          <p className="text-sm font-medium text-green-600 dark:text-green-400">
            {saveText}
          </p>
        )}
        {description && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>
      <button
        onClick={() => onClick(numericPrice)}
        className={`flex w-full h-12 rounded-lg text-sm font-bold justify-center items-center px-4 ${
          buttonType === "primary"
            ? "bg-primary text-white"
            : "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white"
        }`}
      >
        {buttonText}
      </button>
      <div className="flex flex-col gap-2">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="text-sm flex gap-3 items-center text-slate-700 dark:text-slate-300"
          >
            <span className="material-symbols-outlined text-primary">
              check_circle
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SubscriptionPlans() {
  const router = useRouter();
  
  const handleGetAccess = (price: number) => {
    router.push(`/dashboard/payment?price=${price}`);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="flex size-10 shrink-0 items-center justify-center">
          <button onClick={() => router.back()} className="flex items-center justify-center text-slate-800 dark:text-slate-200">
            <span className="material-symbols-outlined !text-2xl">arrow_back</span>
          </button>
        </div>
        <div className="flex-1 text-center">
          {/* This title was removed based on user feedback */}
        </div>
        <div className="w-10 h-10"></div>
      </div>
      
      {/* Tutorial Video Section */}
      <div className="p-4">
        <div className="relative aspect-video w-full rounded-xl overflow-hidden group shadow-lg">
          <Image
            src="https://picsum.photos/seed/tutorial/1280/720"
            alt="Tutorial video thumbnail"
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint="tutorial video"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <button className="text-white" aria-label="Play tutorial video">
              <PlayCircle className="h-16 w-16 text-white/80 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="px-4 pt-4 pb-3">
        <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight text-left">
          Unlock Full Access
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Unlock unlimited access to all courses and resources.
        </p>
      </div>
      {/* Plans Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 py-3">
        <PlanCard
          title="7-Day Free Trial"
          price="Free"
          numericPrice={0}
          duration="for 7 days"
          description="Then $9.99/month. Cancel anytime."
          buttonText="Start Free Trial"
          buttonType="primary"
          features={["Access to all courses", "Downloadable resources"]}
          onClick={handleGetAccess}
        />
        <PlanCard
          title="3-Day Pass"
          price="$1.99"
          numericPrice={1.99}
          duration="/3 days"
          buttonText="Get Access"
          buttonType="secondary"
          features={[
            "Access to all courses",
            "Downloadable resources",
            "Cancel anytime",
          ]}
          onClick={handleGetAccess}
        />
        <PlanCard
          title="Monthly"
          price="$9.99"
          numericPrice={9.99}
          duration="/month"
          buttonText="Choose Monthly"
          buttonType="secondary"
          features={[
            "Access to all courses",
            "Downloadable resources",
            "Cancel anytime",
            "Priority support",
          ]}
          onClick={handleGetAccess}
        />
        <PlanCard
          title="Annual"
          price="$69.99"
          numericPrice={69.99}
          duration="/year"
          highlight
          saveText="Save 40%"
          popularTag
          buttonText="Go Annual"
          buttonType="primary"
          features={[
            "Access to all courses",
            "Downloadable resources",
            "Cancel anytime",
            "Priority support",
            "Exclusive content",
          ]}
          onClick={handleGetAccess}
        />
      </div>
      {/* Footer notice */}
      <div className="px-4 pb-6 pt-2">
        <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal text-center">
          Your payment is secure. All plans auto-renew, but you can cancel
          anytime.
        </p>
      </div>
    </div>
  );
}
