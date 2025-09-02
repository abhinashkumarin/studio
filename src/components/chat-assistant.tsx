"use client";

import { useState, useRef, useEffect, createContext, type ReactNode } from 'react';
import {
  Bot,
  Send,
  Mic,
  X,
  User,
  Volume2,
  Loader2,
  Compass,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { generateDirectionsFromQuery } from '@/ai/flows/generate-directions-from-query';
import { cn } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: ReactNode;
}

export interface ChatContextType {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleExternalQuery: (query: string) => void;
}

export const ChatContext = createContext<ChatContextType | null>(null);

const ChatAssistant = ({ children }: { children?: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  const speechRecognition = useRef<any>(null);

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        speechRecognition.current = new SpeechRecognition();
        speechRecognition.current.continuous = false;
        speechRecognition.current.interimResults = false;
        speechRecognition.current.lang = 'en-US';

        speechRecognition.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          setIsListening(false);
          handleSubmit(new Event('submit'), transcript);
        };

        speechRecognition.current.onerror = (event: any) => {
          console.error('Speech recognition error', event.error);
          toast({ variant: 'destructive', title: 'Voice Error', description: `Could not recognize speech: ${event.error}` });
          setIsListening(false);
        };
      }
    }
  }, [toast]);

  const handleVoiceInput = () => {
    if (speechRecognition.current) {
      if (isListening) {
        speechRecognition.current.stop();
        setIsListening(false);
      } else {
        speechRecognition.current.start();
        setIsListening(true);
      }
    } else {
      toast({ variant: 'destructive', title: 'Unsupported', description: 'Voice recognition is not supported in your browser.' });
    }
  };

  const handleTextToSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    } else {
      toast({ variant: 'destructive', title: 'Unsupported', description: 'Text-to-speech is not supported in your browser.' });
    }
  };

  const handleSubmit = async (e: any, voiceInput = '') => {
    e.preventDefault();
    const currentInput = voiceInput || input;
    if (!currentInput.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: currentInput,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await generateDirectionsFromQuery({ query: currentInput });
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: (
          <div className="space-y-3">
            <p className="font-semibold">Here are your directions:</p>
            <p>{result.directions}</p>
            <div className="flex items-center gap-2">
              <Button asChild size="sm">
                <Link href={result.googleMapsLink} target="_blank" rel="noopener noreferrer">
                  <Compass className="mr-2 h-4 w-4" /> Open in Google Maps
                </Link>
              </Button>
              <Button size="icon" variant="outline" onClick={() => handleTextToSpeech(result.directions)}>
                <Volume2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: "I'm sorry, I couldn't process that request. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleExternalQuery = (query: string) => {
    setInput(query);
    handleSubmit({ preventDefault: () => {} }, query);
  };
  
  if (!isClient) {
    return null;
  }

  return (
    <ChatContext.Provider value={{ isOpen, setIsOpen, handleExternalQuery }}>
      {children}
      <Button
        size="icon"
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg"
        onClick={() => setIsOpen(true)}
      >
        <Bot className="h-8 w-8" />
        <span className="sr-only">Open AI Assistant</span>
      </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex w-full flex-col sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="font-headline text-xl">AI Assistant</SheetTitle>
          </SheetHeader>
          <ScrollArea className="flex-1 -mx-6">
            <div className="flex-1 space-y-4 p-6">
              {messages.map((message) => (
                <div key={message.id} className={cn('flex items-start gap-3', message.role === 'user' ? 'justify-end' : '')}>
                  {message.role === 'assistant' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback><Bot size={20} /></AvatarFallback>
                    </Avatar>
                  )}
                  <div className={cn(
                    'max-w-[80%] rounded-lg p-3 text-sm',
                    message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                  )}>
                    {message.content}
                  </div>
                  {message.role === 'user' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback><User size={20} /></AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                       <AvatarFallback><Bot size={20} /></AvatarFallback>
                    </Avatar>
                    <div className="bg-muted p-3 rounded-lg">
                        <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <SheetFooter>
            <form onSubmit={handleSubmit} className="relative w-full">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for directions, e.g., 'How do I reach Lab-101?'"
                className="pr-20"
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                    }
                }}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                <Button type="button" size="icon" variant="ghost" onClick={handleVoiceInput}>
                  <Mic className={cn('h-5 w-5', isListening && 'text-red-500 animate-pulse')} />
                </Button>
                <Button type="submit" size="icon" variant="ghost" disabled={isLoading}>
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </form>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </ChatContext.Provider>
  );
};

export default ChatAssistant;
