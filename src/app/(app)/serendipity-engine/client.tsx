'use client';

import { useState, useEffect } from 'react';
import { Loader2, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { spontaneousConversation } from '@/ai/flows/spontaneous-conversation';

const topics = [
  "The nature of consciousness.",
  "The balance between tradition and progress.",
  "The meaning of a 'good life'.",
  "The relationship between art and society.",
  "The future of human evolution.",
  "The ethics of artificial intelligence.",
  "The concept of justice in a globalized world.",
  "The role of solitude in personal growth.",
  "The impact of technology on memory.",
  "The definition of 'truth' in the information age.",
  "The intersection of science and spirituality.",
  "The psychology of creativity.",
  "The challenges of interstellar travel.",
  "The evolution of language.",
  "The concept of beauty across cultures.",
];

type ConversationMessage = {
  role: 'user' | 'bot';
  content: string;
};

type ActiveConversation = {
  topic: string;
  messages: ConversationMessage[];
};

export default function SerendipityEngineClient() {
  const [activeConversation, setActiveConversation] = useState<ActiveConversation | null>(null);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [spinningTopic, setSpinningTopic] = useState<string | null>(null);

  const handleSpinTopic = async () => {
    setIsLoading(true);
    setActiveConversation(null);

    const spinDuration = 2000; // 2 seconds
    const intervalTime = 100; // update every 100ms
    let spinInterval: NodeJS.Timeout;

    spinInterval = setInterval(() => {
        const randomTopic = topics[Math.floor(Math.random() * topics.length)];
        setSpinningTopic(randomTopic);
    }, intervalTime);

    setTimeout(async () => {
        clearInterval(spinInterval);
        const finalTopic = topics[Math.floor(Math.random() * topics.length)];
        setSpinningTopic(finalTopic);

        try {
            const { openingLine } = await spontaneousConversation({ topic: finalTopic });
            setActiveConversation({
                topic: finalTopic,
                messages: [{ role: 'bot', content: openingLine }],
            });
        } catch (error) {
            console.error(error);
            toast({
                title: "An error occurred.",
                description: "Failed to start a new conversation. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
            setSpinningTopic(null);
        }
    }, spinDuration);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !activeConversation) return;

    const newMessages: ConversationMessage[] = [
      ...activeConversation.messages,
      { role: 'user', content: message },
    ];

    // Here you would typically call another AI flow to get a response
    // For now, let's add a placeholder bot response
    const placeholderResponse: ConversationMessage = {
        role: 'bot',
        content: "That's a fascinating point. Tell me more."
    };

    setActiveConversation({
      ...activeConversation,
      messages: [...newMessages, placeholderResponse],
    });
    
    setMessage('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Start a New Conversation</CardTitle>
          <CardDescription>
            Press the button to generate a random conversation topic. I'll make the first move.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center items-center p-8">
            <button
                onClick={handleSpinTopic}
                disabled={isLoading}
                className={cn(
                    "relative h-48 w-48 rounded-full flex items-center justify-center text-center p-4",
                    "bg-primary text-primary-foreground font-headline text-lg",
                    "transition-all duration-300 ease-in-out",
                    "hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/50",
                    "disabled:scale-100 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
                )}
            >
                {isLoading ? (
                    <div className="flex flex-col items-center gap-2">
                        {spinningTopic ? (
                           <span className="animate-fade-in">{spinningTopic}</span>
                        ) : (
                           <Loader2 className="h-8 w-8 animate-spin" />
                        )}
                    </div>
                ) : (
                    <span>Spin for a Topic</span>
                )}
            </button>
        </CardContent>
      </Card>

      {activeConversation && (
        <Card className="flex flex-col h-[600px] animate-fade-in">
          <CardHeader>
            <CardTitle className="font-headline">Topic: {activeConversation.topic}</CardTitle>
            <CardDescription>Let's explore this idea together.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col h-0">
            <ScrollArea className="flex-grow pr-4 -mr-4 h-0">
              <div className="space-y-4">
                {activeConversation.messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-start gap-3",
                      message.role === "user" ? "justify-end" : ""
                    )}
                  >
                    {message.role === 'bot' && (
                      <Avatar className="h-8 w-8">
                        <AvatarFallback><Bot /></AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        "rounded-lg px-3 py-2 max-w-[85%]",
                        message.role === 'user'
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      )}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                    {message.role === 'user' && (
                      <Avatar className="h-8 w-8">
                        <AvatarFallback><User /></AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
            <form
              onSubmit={handleSendMessage}
              className="mt-4 flex items-center gap-2 border-t pt-4"
            >
              <Input
                placeholder="Type your response..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-grow"
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
