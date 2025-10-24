import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronRight } from 'lucide-react';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-cityscape');

  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative container mx-auto flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Improve Your City, Together.</h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/80">
          Report civic issues like potholes, broken streetlights, and overflowing garbage. See real-time progress and help make your community better.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/report-issue">
              Report an Issue
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
            <Link href="#resolved-complaints">
              View Resolved Issues
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
