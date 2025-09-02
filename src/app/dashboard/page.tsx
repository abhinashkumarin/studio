import { MapPin, Building, Layers } from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import LocationSearch from '@/components/location-search';
import ChatAssistant from '@/components/chat-assistant';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Find Your Way on Campus
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">
                Search for any location at VGU to get instant directions.
              </p>
            </div>

            <div className="mt-8">
              <LocationSearch />
            </div>

            <div className="mt-12">
              <h2 className="font-headline text-2xl font-semibold">Quick Access</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg border bg-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-headline text-lg font-medium">My Schedule</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">View your upcoming classes and their locations.</p>
                </div>
                <div className="rounded-lg border bg-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Building className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-headline text-lg font-medium">Campus Buildings</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Explore a directory of all campus buildings.</p>
                </div>
                <div className="rounded-lg border bg-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Layers className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-headline text-lg font-medium">Campus Events</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">See what's happening around the university.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <ChatAssistant />
      <Footer />
    </div>
  );
}
