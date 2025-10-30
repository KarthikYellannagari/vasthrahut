
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Bot, X, Send, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { nanoid } from 'nanoid';
import { cn } from '@/lib/utils';
import { chat } from '@/ai/flows/chat';
import { synthesizeSpeech } from '@/ai/flows/tts';


export interface Message {
  id: string;
  text: string;
  role: 'user' | 'assistant';
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);

   useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Welcome message
      const welcomeText = "Hi! I'm VasthraAI, your personal AI assistant. How can I help you?";
      const welcomeMessage: Message = {
        id: nanoid(),
        text: welcomeText,
        role: 'assistant',
      };
      setMessages([welcomeMessage]);

      // Synthesize speech for the welcome message
      synthesizeSpeech(welcomeText)
        .then(audioDataUri => {
          setAudioSrc(audioDataUri);
        })
        .catch(console.error);
    }
  }, [isOpen]);

  useEffect(() => {
    if (audioSrc && audioRef.current) {
        audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    }
  }, [audioSrc]);

  useEffect(() => {
    // Scroll to the bottom when messages change
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: nanoid(), text: input, role: 'user' };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    
    try {
        const assistantResponse = await chat(newMessages);
        const assistantMessage: Message = {
            id: nanoid(),
            text: assistantResponse,
            role: 'assistant',
        };
        setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
        console.error("Chatbot error:", error);
        const errorMessage: Message = {
            id: nanoid(),
            text: "I'm sorry, I'm having some trouble connecting. Please try again later.",
            role: 'assistant',
        };
        setMessages((prev) => [...prev, errorMessage]);
    }


    setIsLoading(false);
  };

  return (
    <>
      <audio ref={audioRef} src={audioSrc || undefined} />
      <Button
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Chatbot"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </Button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50">
          <Card className="w-[380px] h-[540px] flex flex-col shadow-2xl animate-glow bg-chatbot-gradient">
            <CardHeader className="bg-transparent text-primary-foreground">
              <CardTitle className="flex items-center gap-2">
                <Bot /> VasthraAI
              </CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Your personal fashion assistant.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 p-0 bg-background/80 backdrop-blur-lg rounded-t-lg">
              <ScrollArea className="h-full" ref={scrollAreaRef}>
                 <div className="space-y-4 p-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        'flex gap-3 text-sm',
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      {message.role === 'assistant' && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          'rounded-2xl p-3 max-w-[80%]',
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground rounded-br-none'
                            : 'bg-muted rounded-bl-none'
                        )}
                      >
                        <p>{message.text}</p>
                      </div>
                      {message.role === 'user' && (
                         <Avatar className="w-8 h-8">
                          <AvatarFallback>
                            <User className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                       <Avatar className="w-8 h-8 mr-3">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      <div className="bg-muted rounded-2xl rounded-bl-none p-3">
                        <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]" />
                            <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]" />
                            <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" />
                        </div>
                      </div>
                    </div>
                  )}
                 </div>
              </ScrollArea>
            </CardContent>
            <div className="p-4 border-t border-white/10">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about fashion..."
                  className="flex-1 bg-transparent text-white placeholder:text-white/60 border-white/20 focus-visible:ring-offset-0 focus-visible:ring-purple-400"
                  disabled={isLoading}
                />
                <Button type="submit" size="icon" disabled={isLoading} variant="secondary">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
