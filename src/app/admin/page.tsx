"use client";

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { locations as initialLocations, type Location } from '@/lib/locations';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ChatAssistant from '@/components/chat-assistant';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';

type LocationFormData = Omit<Location, 'id' | 'lat' | 'lng'> & {
    lat: string;
    lng: string;
};

function LocationForm({
  location,
  onSave,
  onClose,
}: {
  location: Partial<Location> | null;
  onSave: (location: Location) => void;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState<LocationFormData>({
    name: location?.name || '',
    building: location?.building || '',
    floor: location?.floor || '',
    type: location?.type || 'classroom',
    lat: String(location?.lat || ''),
    lng: String(location?.lng || ''),
    description: location?.description || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: Location['type']) => {
    setFormData((prev) => ({ ...prev, type: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLocation: Location = {
      ...formData,
      id: location?.id || new Date().toISOString(),
      lat: parseFloat(formData.lat),
      lng: parseFloat(formData.lng),
    };
    onSave(newLocation);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="building">Building</Label>
          <Input id="building" name="building" value={formData.building} onChange={handleChange} required />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="floor">Floor</Label>
          <Input id="floor" name="floor" value={formData.floor} onChange={handleChange} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">Type</Label>
          <Select onValueChange={handleSelectChange} defaultValue={formData.type}>
            <SelectTrigger id="type">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="classroom">Classroom</SelectItem>
              <SelectItem value="lab">Lab</SelectItem>
              <SelectItem value="workshop">Workshop</SelectItem>
              <SelectItem value="office">Office</SelectItem>
              <SelectItem value="building">Building</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="lat">Latitude</Label>
          <Input id="lat" name="lat" type="number" step="any" value={formData.lat} onChange={handleChange} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lng">Longitude</Label>
          <Input id="lng" name="lng" type="number" step="any" value={formData.lng} onChange={handleChange} required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" value={formData.description} onChange={handleChange} />
      </div>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </DialogClose>
        <Button type="submit">Save</Button>
      </DialogFooter>
    </form>
  );
}

export default function AdminPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // In a real app, you'd fetch this data.
    // For this mock, we ensure client-side only state.
    setLocations(initialLocations);
    setIsClient(true);
  }, []);

  const handleSaveLocation = (location: Location) => {
    const isEditing = locations.some((l) => l.id === location.id);
    if (isEditing) {
      setLocations(locations.map((l) => (l.id === location.id ? location : l)));
      toast({ title: 'Success', description: 'Location updated successfully.' });
    } else {
      setLocations([...locations, location]);
      toast({ title: 'Success', description: 'Location added successfully.' });
    }
    setIsDialogOpen(false);
    setEditingLocation(null);
  };

  const handleDeleteLocation = (id: string) => {
    setLocations(locations.filter((l) => l.id !== id));
    toast({ title: 'Success', description: 'Location deleted.' });
  };
  
  const handleSendNotification = () => {
    if (!notificationMessage.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Notification message cannot be empty.' });
      return;
    }
    console.log("Sending notification:", notificationMessage);
    toast({ title: 'Notification Sent', description: 'Your message has been broadcasted.' });
    setNotificationMessage('');
  }

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Manage campus data and send notifications.
          </p>

          <Tabs defaultValue="locations" className="mt-8">
            <TabsList>
              <TabsTrigger value="locations">Manage Locations</TabsTrigger>
              <TabsTrigger value="notifications">Send Notifications</TabsTrigger>
            </TabsList>
            <TabsContent value="locations" className="mt-4">
              <div className="rounded-lg border">
                <div className="flex items-center justify-between p-4">
                  <h2 className="font-headline text-xl font-semibold">Campus Locations</h2>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={() => setEditingLocation(null)}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Location
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{editingLocation ? 'Edit Location' : 'Add New Location'}</DialogTitle>
                      </DialogHeader>
                      <LocationForm
                        location={editingLocation}
                        onSave={handleSaveLocation}
                        onClose={() => setIsDialogOpen(false)}
                      />
                    </DialogContent>
                  </Dialog>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Building</TableHead>
                      <TableHead>Floor</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {locations.map((location) => (
                      <TableRow key={location.id}>
                        <TableCell className="font-medium">{location.name}</TableCell>
                        <TableCell>{location.building}</TableCell>
                        <TableCell>{location.floor}</TableCell>
                        <TableCell className="capitalize">{location.type}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setEditingLocation(location);
                              setIsDialogOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDeleteLocation(location.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
            <TabsContent value="notifications" className="mt-4">
                <div className="rounded-lg border p-4">
                    <h2 className="font-headline text-xl font-semibold">Broadcast Notification</h2>
                    <p className="text-muted-foreground text-sm">Send a message to all users.</p>
                    <div className="mt-4 space-y-4">
                         <Textarea 
                            placeholder="Type your notification message here..." 
                            value={notificationMessage}
                            onChange={(e) => setNotificationMessage(e.target.value)}
                            rows={5}
                         />
                         <Button onClick={handleSendNotification}>Send Notification</Button>
                    </div>
                </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <ChatAssistant />
      <Footer />
    </div>
  );
}
