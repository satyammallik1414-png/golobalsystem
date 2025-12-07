
import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A2A] text-[#E0E0FF]" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <style>{`
        :root {
          --deep-royal-navy: #0A0A2A;
          --rich-premium-blue: #1A1A4D;
          --soft-white-blue: #E0E0FF;
          --pure-white: #FFFFFF;
          --elegant-gold-accent: #F5C542;
        }
        body {
          background-color: var(--deep-royal-navy);
        }
        .gradient-bg {
          background-image: linear-gradient(180deg, var(--deep-royal-navy) 0%, var(--rich-premium-blue) 100%);
        }
        .glassmorphism {
          background: rgba(26, 26, 77, 0.4);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(224, 224, 255, 0.2);
        }
        .gold-glow {
          box-shadow: 0 0 15px 2px rgba(245, 197, 66, 0.5);
        }
      `}</style>

      <div className="gradient-bg">
        <div className="relative px-6 pt-8 pb-12 overflow-hidden">
          <div className="absolute top-0 left-0 w-48 h-48 bg-[var(--elegant-gold-accent)]/10 rounded-full -translate-x-1/4 -translate-y-1/4 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full translate-x-1/4 translate-y-1/4 blur-3xl"></div>

          <header className="relative flex justify-between items-center mb-10">
            <div className="text-xl font-bold text-white">EduVerse</div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20">
              <span className="material-symbols-outlined text-white">menu</span>
            </button>
          </header>

          {/* HERO + LOGIN */}
          <main className="relative z-10">
            <h1 className="text-4xl font-bold text-[var(--pure-white)] mb-4 leading-tight">
              Unlock Your Potential
            </h1>
            <p className="text-[var(--soft-white-blue)] mb-8">
              Start your learning journey with us. A new world of knowledge awaits.
            </p>

            <div className="glassmorphism rounded-2xl p-6 mb-12">
              <form className="space-y-4">
                <div>
                  <label className="sr-only" htmlFor="username">Username</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      person
                    </span>
                    <input
                      id="username"
                      type="text"
                      placeholder="Username"
                      className="w-full bg-white/5 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-[var(--elegant-gold-accent)] focus:border-[var(--elegant-gold-accent)] transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="sr-only" htmlFor="password">Password</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      lock
                    </span>
                    <input
                      id="password"
                      type="password"
                      placeholder="Password"
                      className="w-full bg-white/5 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-[var(--elegant-gold-accent)] focus:border-[var(--elegant-gold-accent)] transition"
                    />
                  </div>
                </div>

                <Link href="/login" passHref>
                  <button
                    type="submit"
                    className="w-full bg-[var(--elegant-gold-accent)] text-[var(--deep-royal-navy)] font-bold py-3 rounded-lg hover:bg-yellow-400 transition gold-glow"
                  >
                    LOG IN
                  </button>
                </Link>
              </form>

              <p className="text-center text-sm text-gray-400 mt-6">
                Don't have an account?{" "}
                <Link className="font-semibold text-[var(--elegant-gold-accent)] hover:underline" href="/signup">
                  Sign up
                </Link>
              </p>
            </div>
          </main>
        </div>

        {/* WHY CHOOSE US */}
        <section className="px-6 py-12 bg-[var(--deep-royal-navy)] rounded-t-3xl">
          <h2 className="text-2xl font-bold text-center mb-8 text-[var(--pure-white)]">
            Why Choose EduVerse?
          </h2>

          <div className="space-y-6">

            {/* Card 1 */}
            <div className="flex items-start p-4 rounded-xl bg-[var(--rich-premium-blue)]/50 border border-[var(--soft-white-blue)]/10">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--elegant-gold-accent)]/10 flex items-center justify-center mr-4">
                <span className="material-symbols-outlined text-2xl text-[var(--elegant-gold-accent)]">
                  auto_awesome
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-[var(--pure-white)]">
                  Interactive Learning
                </h3>
                <p className="text-sm text-[var(--soft-white-blue)]/80">
                  Engage with content like never before with our gamified modules.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex items-start p-4 rounded-xl bg-[var(--rich-premium-blue)]/50 border border-[var(--soft-white-blue)]/10">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--elegant-gold-accent)]/10 flex items-center justify-center mr-4">
                <span className="material-symbols-outlined text-2xl text-[var(--elegant-gold-accent)]">
                  school
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-[var(--pure-white)]">
                  Expert Instructors
                </h3>
                <p className="text-sm text-[var(--soft-white-blue)]/80">
                  Learn from the best in the industry with our curated courses.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex items-start p-4 rounded-xl bg-[var(--rich-premium-blue)]/50 border border-[var(--soft-white-blue)]/10">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--elegant-gold-accent)]/10 flex items-center justify-center mr-4">
                <span className="material-symbols-outlined text-2xl text-[var(--elegant-gold-accent)]">
                  schedule
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-[var(--pure-white)]">
                  Flexible Schedule
                </h3>
                <p className="text-sm text-[var(--soft-white-blue)]/80">
                  Learn at your own pace, anytime, anywhere.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* ANNOUNCEMENTS */}
        <section className="px-6 py-12">
          <h2 className="text-2xl font-bold text-center mb-8 text-[var(--pure-white)]">
            Announcements
          </h2>

          <div className="space-y-4">

            {/* Announcement 1 */}
            <div className="p-5 rounded-xl glassmorphism">
              <div className="flex items-center mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider bg-[var(--elegant-gold-accent)] text-[var(--deep-royal-navy)] px-2 py-1 rounded">
                  New
                </span>
                <p className="ml-auto text-xs text-gray-400">Oct 26, 2023</p>
              </div>
              <h3 className="font-semibold text-[var(--pure-white)] mb-1">
                New Course: Quantum Computing Basics
              </h3>
              <p className="text-sm text-[var(--soft-white-blue)]/80">
                Dive into the future of computing with our latest course offering.
              </p>
            </div>

            {/* Announcement 2 */}
            <div className="p-5 rounded-xl glassmorphism">
              <div className="flex items-center mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider bg-blue-300 text-[var(--deep-royal-navy)] px-2 py-1 rounded">
                  Event
                </span>
                <p className="ml-auto text-xs text-gray-400">Oct 24, 2023</p>
              </div>
              <h3 className="font-semibold text-[var(--pure-white)] mb-1">
                Upcoming Webinar: AI in Education
              </h3>
              <p className="text-sm text-[var(--soft-white-blue)]/80">
                Join our live session with industry experts. Limited seats available.
              </p>
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="px-6 py-10 mt-8 text-center bg-[var(--rich-premium-blue)]/30">
          <div className="text-lg font-bold text-white mb-4">EduVerse</div>
          <div className="flex justify-center space-x-6 mb-6">
            <a className="text-[var(--soft-white-blue)] hover:text-white" href="#">Courses</a>
            <a className="text-[var(--soft-white-blue)] hover:text-white" href="#">About</a>
            <a className="text-[var(--soft-white-blue)] hover:text-white" href="#">Contact</a>
          </div>
          <p className="text-xs text-gray-500">
            © 2023 EduVerse. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
