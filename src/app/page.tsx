
'use client';

import React from 'react';
import Link from 'next/link';
import {useUserStore} from '@/stores/user-store';

export default function HomePage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-200 min-h-screen">
      {/* HEADER */}
      <header className="flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl p-4 sticky top-0 z-50 justify-between border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center size-8 bg-primary rounded-full text-white">
            <span className="material-symbols-outlined text-xl">school</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold">Ed-System</h2>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Link href="/super-admin-login" passHref>
            <button className="h-9 px-4 rounded-lg bg-white/10 border border-white/20 text-white backdrop-blur-md flex items-center justify-center gap-2 text-sm transition-colors hover:bg-white/20">
              <span className="material-symbols-outlined text-base">admin_panel_settings</span>
              Admin
            </button>
          </Link>
          <Link href="/login" passHref>
            <button className="h-9 px-4 rounded-lg bg-white/10 border border-white/20 text-white backdrop-blur-md flex items-center justify-center gap-2 text-sm transition-colors hover:bg-white/20">
              <span className="material-symbols-outlined text-base">group</span>
              Teacher
            </button>
          </Link>
          <Link href="/hod-login" passHref>
            <button className="h-9 px-4 rounded-lg bg-white/10 border border-white/20 text-white backdrop-blur-md flex items-center justify-center gap-2 text-sm transition-colors hover:bg-white/20">
              <span className="material-symbols-outlined text-base">person_search</span>
              HOD Panel
            </button>
          </Link>
        </div>
        
        <button className="h-10 w-10 flex items-center justify-center text-slate-900 dark:text-white md:hidden">
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>
      </header>

      {/* HERO SECTION */}
      <div className="relative p-4">
        <div className="relative min-h-[520px] rounded-xl overflow-hidden flex flex-col items-center justify-center gap-8 bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5] to-[#9333EA] opacity-80"></div>

          <div
            className="absolute inset-0 bg-cover bg-center mix-blend-overlay"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
            }}
            data-ai-hint="university campus collage"
          />

          <div className="relative z-10 text-center flex flex-col items-center gap-8 p-4">
            <div>
              <h1 className="text-white text-4xl sm:text-5xl font-black">
                The Future of Education, Connected
              </h1>
              <p className="text-white/90 text-base max-w-md mx-auto mt-2">
                Your all-in-one platform for seamless learning, management, and success.
              </p>
            </div>
             <Link href="/signup" passHref>
                <button className="h-12 px-8 rounded-xl bg-white text-primary font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-white/90 transition-colors">
                  Get Started
                </button>
              </Link>
          </div>
        </div>
      </div>

      {/* FEATURES GRID */}
      <div className="grid grid-cols-2 gap-4 p-4">
        {[
          { icon: "slideshow", title: "Online Learning", desc: "Engage from anywhere." },
          { icon: "manage_accounts", title: "Student Management", desc: "Data and progress." },
          { icon: "account_balance", title: "College Access", desc: "Connect with institutions." },
          { icon: "checklist", title: "Results & Attendance", desc: "Instant performance access." },
        ].map((item, index) => (
          <div
            key={index}
            className="p-4 flex flex-col gap-2 rounded-xl border bg-white dark:bg-slate-900 dark:border-slate-800"
          >
            <span className="material-symbols-outlined text-primary text-3xl">{item.icon}</span>
            <h2 className="font-bold text-slate-900 dark:text-white">{item.title}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* DISCOVER FEATURES */}
      <div className="py-6">
        <h2 className="text-xl font-bold px-4 pb-3 dark:text-white">Discover Our Features</h2>

        <div className="flex overflow-x-auto gap-4 px-4 pb-4 -mb-4 no-scrollbar">
          {[
            {
              title: "Smart Attendance",
              desc: "Automated, real-time attendance tracking.",
              img: "https://images.unsplash.com/photo-1517486808906-6538cb3b8656?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              hint: "student attendance",
            },
            {
              title: "Online Classes",
              desc: "Live, interactive virtual classrooms.",
              img: "https://images.unsplash.com/photo-1591115765324-21a5a70ac3b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              hint: "online class"
            },
            {
              title: "Assignments",
              desc: "Submit, track, and receive feedback.",
              img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              hint: "student assignment",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="min-w-[280px] rounded-xl border bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl overflow-hidden"
            >
              <div
                className="aspect-video bg-cover"
                style={{ backgroundImage: `url("${item.img}")` }}
                data-ai-hint={item.hint}
              ></div>

              <div className="p-4">
                <p className="text-lg font-bold dark:text-white">{item.title}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ANNOUNCEMENT */}
      <div className="p-4">
        <div className="p-6 rounded-xl border bg-gradient-to-br from-white to-indigo-50 dark:from-slate-900 dark:to-[#1a1f3b] shadow-md">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined">campaign</span>
            </div>
            <h3 className="font-bold text-lg dark:text-white">Latest Announcements</h3>
          </div>

          <p className="font-semibold mt-3">New Feature: Parent Portal Launched!</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track child progress, attendance, and assignments in real-time.
          </p>
          
          <Link href="/dashboard/announcements" passHref>
            <button className="mt-4 px-4 h-10 border rounded-lg text-sm dark:hover:bg-slate-700 dark:border-slate-700 transition-colors">
              View All
            </button>
          </Link>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-white dark:bg-slate-900 border-t mt-10 p-6 text-center">
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="size-8 rounded-full bg-primary text-white flex items-center justify-center">
            <span className="material-symbols-outlined">school</span>
          </div>
          <span className="font-semibold text-xl dark:text-white">Ed-System</span>
        </div>

        <div className="flex justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
          <Link href="#">About</Link>
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Contact</Link>
        </div>

        <p className="text-sm text-slate-400 mt-4">© 2024 Ed-System™. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
