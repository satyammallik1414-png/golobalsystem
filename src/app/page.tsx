
'use client';

import { Button } from "@/components/ui/button";
import { CampusConnectLogo } from "@/components/icons";
import Link from "next/link";
import Image from "next/image";
import placeholderImageData from '@/lib/placeholder-images.json';

export default function HomePage() {
  const heroImage = placeholderImageData.placeholderImages.find(img => img.id === 'campus-hero');

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex h-20 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <CampusConnectLogo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">CampusConnect</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Features</Link>
          <Link href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Pricing</Link>
          <Link href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">About</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-24">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              The Future of Campus Management
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Streamline operations, enhance student engagement, and build a smarter, more connected campus with our all-in-one platform.
            </p>
            <Button size="lg" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
          <div className="flex justify-center">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="Campus illustration"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
