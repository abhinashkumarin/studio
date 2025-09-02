"use client";
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Map,
  Search,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Autoplay from "embla-carousel-autoplay"

export default function Home() {
  const features = [
    {
      icon: <Search className="h-8 w-8 text-primary" />,
      title: 'Effortless Search',
      description: 'Quickly find any classroom, lab, or office with our powerful, autocomplete-enabled search.',
    },
    {
      icon: <Map className="h-8 w-8 text-primary" />,
      title: 'Interactive Navigation',
      description: 'Get clear, step-by-step directions and Google Maps routes to your destination instantly.',
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Assistant',
      description: 'Just ask! Our AI chatbot provides directions, location info, and answers your questions in real-time.',
    },
  ];

  const carouselImages = [
    { src: "https://picsum.photos/1200/800?random=1", alt: "VGU Campus", hint: "university campus" },
    { src: "https://picsum.photos/1200/800?random=2", alt: "VGU Library", hint: "modern library" },
    { src: "https://picsum.photos/1200/800?random=3", alt: "VGU Tech Block", hint: "university building" },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative h-[60vh] w-full md:h-[70vh]">
          <Carousel
            opts={{ loop: true }}
            className="h-full w-full"
            plugins={[
              Autoplay({
                delay: 5000,
                stopOnInteraction: false,
              }),
            ]}
          >
            <CarouselContent className="h-full">
              {carouselImages.map((image, index) => (
                <CarouselItem key={index} className="h-full">
                  <div className="relative h-full w-full">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      data-ai-hint={image.hint}
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-black/50" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white" />
          </Carousel>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
            <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Welcome to Campus Navigator
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl">
              Your smart guide to Vivekananda Global University. Find your way, simplified.
            </p>
            <div className="mt-8 flex gap-4">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold sm:text-4xl">
                Everything You Need for Campus Life
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Navigate with confidence, get information instantly, and stay connected.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      {feature.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="font-headline text-xl font-semibold">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
