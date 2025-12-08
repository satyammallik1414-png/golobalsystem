
import React from "react";  

export default function SubscriptionPlans() {   
  return (     
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen text-slate-900">       
      <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">         
        <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">           
          <div className="flex size-10 shrink-0 items-center justify-center text-slate-800 dark:text-slate-200">             
            <span className="material-symbols-outlined !text-2xl">arrow_back</span>           
          </div>           
          <h2 className="flex-1 text-lg font-bold leading-tight tracking-[-0.015em] text-slate-900 dark:text-white">Choose Your Plan</h2>           
          <div className="w-10 h-10" />         
        </header>          
        <main className="px-4 pt-4 pb-3">           
          <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight text-left">Unlock Full Access</h1>           
          <p className="text-slate-600 dark:text-slate-400 mt-2">Unlock unlimited access to all courses and resources.</p>            
          <section className="flex flex-col gap-4 py-3">             
            <div className="flex flex-1 flex-col gap-4 rounded-xl border border-solid border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-6">               
              <div className="flex flex-col gap-1">                 
                <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight">7-Day Free Trial</h3>                 
                <p className="flex items-baseline gap-1 text-slate-900 dark:text-white">                   
                  <span className="text-4xl font-black leading-tight tracking-[-0.033em]">Free</span>                   
                  <span className="text-base font-bold leading-tight text-slate-700 dark:text-slate-300">for 7 days</span>                 
                </p>                 
                <p className="text-sm font-normal text-slate-500 dark:text-slate-400">Then $9.99/month. Cancel anytime.</p>               
              </div>               
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">                 
                <span className="truncate">Start Free Trial</span>               
              </button>               
              <div className="flex flex-col gap-2 mt-2">                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Access to all courses                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Downloadable resources                 
                </div>               
              </div>             
            </div>              
            <div className="flex flex-1 flex-col gap-4 rounded-xl border border-solid border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-6">               
              <div className="flex flex-col gap-1">                 
                <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight">3-Day Pass</h3>                 
                <p className="flex items-baseline gap-1 text-slate-900 dark:text-white">                   
                  <span className="text-4xl font-black leading-tight tracking-[-0.033em]">$1.99</span>                   
                  <span className="text-base font-bold leading-tight text-slate-700 dark:text-slate-300">/3 days</span>                 
                </p>               
              </div>               
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-bold leading-normal tracking-[0.015em]">                 
                <span className="truncate">Get Access</span>               
              </button>               
              <div className="flex flex-col gap-2 mt-2">                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Access to all courses                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Downloadable resources                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Cancel anytime                 
                </div>               
              </div>             
            </div>              
            <div className="flex flex-1 flex-col gap-4 rounded-xl border border-solid border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-6">               
              <div className="flex flex-col gap-1">                 
                <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight">Monthly</h3>                 
                <p className="flex items-baseline gap-1 text-slate-900 dark:text-white">                   
                  <span className="text-4xl font-black leading-tight tracking-[-0.033em]">$9.99</span>                   
                  <span className="text-base font-bold leading-tight text-slate-700 dark:text-slate-300">/month</span>                 
                </p>               
              </div>               
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-bold leading-normal tracking-[0.015em]">                 
                <span className="truncate">Choose Monthly</span>               
              </button>               
              <div className="flex flex-col gap-2 mt-2">                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Access to all courses                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Downloadable resources                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Cancel anytime                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Priority support                 
                </div>               
              </div>             
            </div>              
            <div className="flex flex-1 flex-col gap-4 rounded-xl border-2 border-solid border-primary bg-primary/10 dark:bg-primary/20 backdrop-blur-sm p-6 relative overflow-hidden">               
              <div className="flex flex-col gap-1">                 
                <div className="flex items-center justify-between">                   
                  <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight">Annual</h3>                   
                  <p className="text-white text-xs font-medium leading-normal tracking-[0.015em] rounded-full bg-orange-500 px-3 py-1 text-center z-10">Most Popular</p>                 
                </div>                 
                <p className="flex items-baseline gap-1 text-slate-900 dark:text-white">                   
                  <span className="text-4xl font-black leading-tight tracking-[-0.033em]">$69.99</span>                   
                  <span className="text-base font-bold leading-tight text-slate-700 dark:text-slate-300">/year</span>                 
                </p>                 
                <p className="text-sm font-medium text-green-600 dark:text-green-400">Save 40%</p>               
              </div>               
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">                 
                <span className="truncate">Go Annual</span>               
              </button>               
              <div className="flex flex-col gap-2 mt-2">                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Access to all courses                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Downloadable resources                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Cancel anytime                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Priority support                 
                </div>                 
                <div className="text-sm font-normal leading-normal flex gap-3 items-center text-slate-700 dark:text-slate-300">                   
                  <span className="material-symbols-outlined text-primary">check_circle</span>                   Exclusive content                 
                </div>               
              </div>             
            </div>           
          </section>            
          <footer className="px-4 pb-6 pt-2">             
            <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal text-center">Your payment is secure. All plans auto-renew, but you can cancel anytime.</p>           
          </footer>         
        </main>       
      </div>        
      {/* Inline styles to preserve a few custom rules from the original HTML */}       
      <style>{`         .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; font-size: 20px; }         :root { --primary: #135bec; --background-light: #f6f6f8; --background-dark: #101622; }         .bg-background-light { background-color: var(--background-light); }         .bg-background-dark { background-color: var(--background-dark); }         .bg-primary { background-color: var(--primary); }       `}</style>     
    </div>   
  ); 
}
