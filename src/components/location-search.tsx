"use client";

import { useState, useEffect, useContext } from 'react';
import {
  Search,
  Building,
  DoorClosed,
  FlaskConical,
  Briefcase,
  Layers,
  MapPin,
  Compass
} from 'lucide-react';
import { locations, type Location } from '@/lib/locations';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ChatContext } from './chat-assistant';

const locationIcons = {
  classroom: <DoorClosed className="mr-2 h-4 w-4" />,
  lab: <FlaskConical className="mr-2 h-4 w-4" />,
  workshop: <FlaskConical className="mr-2 h-4 w-4" />,
  office: <Briefcase className="mr-2 h-4 w-4" />,
  building: <Building className="mr-2 h-4 w-4" />,
};

export default function LocationSearch() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [isClient, setIsClient] = useState(false);
  const chatContext = useContext(ChatContext);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSelectLocation = (locationId: string) => {
    const location = locations.find(l => l.id === locationId) || null;
    setSelectedLocation(location);
  };
  
  const handleGetDirections = () => {
    if (selectedLocation && chatContext) {
      chatContext.setIsOpen(true);
      const query = `How do I get to ${selectedLocation.name}, ${selectedLocation.building}?`;
      chatContext.handleExternalQuery(query);
    }
  }

  if (!isClient) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Search className="h-6 w-6" /> Location Finder
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Command className="rounded-lg border shadow-md">
            <CommandInput placeholder="Type a location name..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Locations">
                {locations.map((location) => (
                  <CommandItem
                    key={location.id}
                    onSelect={() => handleSelectLocation(location.id)}
                    className="cursor-pointer"
                    value={location.id}
                  >
                    {locationIcons[location.type]}
                    <span>{location.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{location.building}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CardContent>
      </Card>
      
      <Card className={selectedLocation ? 'block' : 'hidden md:block'}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <MapPin className="h-6 w-6" /> Location Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedLocation ? (
            <div>
              <h3 className="font-headline text-xl font-semibold">{selectedLocation.name}</h3>
              <p className="text-muted-foreground">{selectedLocation.description}</p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span>Building: <strong>{selectedLocation.building}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-muted-foreground" />
                  <span>Floor: <strong>{selectedLocation.floor}</strong></span>
                </div>
              </div>
              <Button onClick={handleGetDirections} className="mt-6 w-full">
                <Compass className="mr-2 h-4 w-4" /> Get Directions
              </Button>
            </div>
          ) : (
            <div className="flex h-full min-h-[150px] items-center justify-center text-center">
              <p className="text-muted-foreground">Select a location to see details here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
