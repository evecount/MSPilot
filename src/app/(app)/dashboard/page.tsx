
'use client';

import Link from 'next/link'
import React, { useState, useRef } from 'react';
import { BrainCircuit, Sparkles, Binary, Blend, HelpCircle, RefreshCw, Ruler, BookText, GitCompare, Loader2, Bot, User, Send, Code, Sigma, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppHeader } from '@/components/app-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { spontaneousConversation } from '@/ai/flows/spontaneous-conversation';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';

const features = [
  {
    icon: <BrainCircuit className="h-6 w-6 text-primary" />,
    title: 'Contextual Understanding',
    href: '/contextual-understanding',
    description: 'Decompose language to understand its emotional and intellectual nuances.'
  },
  {
    icon: <GitCompare className="h-6 w-6 text-primary" />,
    title: 'Comparative Analysis',
    href: '/comparative-analysis',
    description: 'Measure the semantic "distance" between two concepts to reveal hidden relationships.'
  },
   {
    icon: <Binary className="h-6 w-6 text-primary" />,
    title: 'Paradoxical Inquiry',
    href: '/paradoxical-inquiry',
    description: 'Deconstruct a concept to find the opposing ideas held within it.'
  },
  {
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    title: 'Adaptive Anticipation',
    href: '/adaptive-anticipation',
    description: 'Foresee user requirements based on interaction history.'
  },
  {
    icon: <Blend className="h-6 w-6 text-primary" />,
    title: 'Creative Synthesis',
    href: '/creative-synthesis',
    description: 'Combine distinct concepts to generate novel ideas, artwork, or stories.'
  },
  {
    icon: <HelpCircle className="h-6 w-6 text-primary" />,
    title: 'Emergent Inquiry',
    href: '/emergent-inquiry',
    description: 'Provide a topic and let the AI ask questions to build a knowledge base together.'
  },
  {
    icon: <RefreshCw className="h-6 w-6 text-primary" />,
    title: 'Serendipity Engine',
    href: '/serendipity-engine',
    description: 'The institutionalized "Aha!" moment. A completed algorithm born from collaboration.'
  },
  {
    icon: <Ruler className="h-6 w-6 text-primary" />,
    title: 'Dimensional Analysis',
    href: '/dimensional-analysis',
    description: 'Map concepts to a high-dimensional space where distance and direction define meaning.'
  }
];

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

export default function DashboardPage() {
    const [activeConversation, setActiveConversation] = useState<ActiveConversation | null>(null);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const [spinningTopic, setSpinningTopic] = useState<string | null>(null);
    const [isSpinning, setIsSpinning] = useState(false);
    const spinInterval = useRef<NodeJS.Timeout | null>(null);

    const handleSpinStart = () => {
        setIsSpinning(true);
        setActiveConversation(null);
        spinInterval.current = setInterval(() => {
            const randomTopic = topics[Math.floor(Math.random() * topics.length)];
            setSpinningTopic(randomTopic);
        }, 100);
    };

    const handleSpinEnd = async () => {
        setIsSpinning(false);
        if (spinInterval.current) {
            clearInterval(spinInterval.current);
        }

        const finalTopic = spinningTopic || topics[Math.floor(Math.random() * topics.length)];
        setSpinningTopic(finalTopic); // Lock in the final topic
        setIsLoading(true);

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
            setSpinningTopic(null); // Clear for the next spin
        }
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || !activeConversation) return;

        const newMessages: ConversationMessage[] = [
        ...activeConversation.messages,
        { role: 'user', content: message },
        ];

        // Placeholder for the next step in the flow
        const placeholderResponse: ConversationMessage = {
            role: 'bot',
            content: "That's an interesting direction. How would we measure the relationship between these two ideas? What existing examples can we compare?"
        };

        setActiveConversation({
        ...activeConversation,
        messages: [...newMessages, placeholderResponse],
        });
        
        setMessage('');
    };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <Card className="relative isolate overflow-hidden">
           <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#22404_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
          <CardContent className="p-8 md:p-12 space-y-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-headline tracking-tight sm:text-6xl">
                Deconstructing Complexity
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Iconic companies can be seen as complex systems built from simple algorithms. This is your invitation to build. Spin the wheel to begin our collaboration.
              </p>
            </div>
            <div className="flex justify-center items-center">
                <button
                    onMouseDown={handleSpinStart}
                    onMouseUp={handleSpinEnd}
                    onMouseLeave={isSpinning ? handleSpinEnd : undefined} // Stop if mouse leaves while spinning
                    onTouchStart={handleSpinStart}
                    onTouchEnd={handleSpinEnd}
                    disabled={isLoading}
                    className={cn(
                        "relative h-48 w-48 rounded-full flex items-center justify-center text-center p-4 select-none",
                        "bg-primary text-primary-foreground font-headline text-lg",
                        "transition-all duration-300 ease-in-out",
                        "hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/50",
                        "active:scale-100",
                        "disabled:scale-100 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
                    )}
                >
                    {isLoading ? (
                        <Loader2 className="h-8 w-8 animate-spin" />
                    ) : isSpinning || spinningTopic ? (
                         <span className="animate-fade-in">{spinningTopic}</span>
                    ) : (
                        <span>Hold to Spin</span>
                    )}
                </button>
            </div>
          </CardContent>
        </Card>

        {activeConversation && (
            <Card className="flex flex-col h-[600px] animate-fade-in">
            <CardHeader>
                <CardTitle className="font-headline">Topic: {activeConversation.topic}</CardTitle>
                <CardDescription>Let's explore this idea together to find and solve a problem.</CardDescription>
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
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2"><Code className="h-6 w-6 text-primary" /> TL;DR: A Synthesized Algorithm</CardTitle>
                <CardDescription>
                    This is an example of what we can build. This algorithm designs efficient delivery routes by combining our core modes of reasoning.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                        <Truck className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-foreground">Dynamic Route Optimization</h3>
                        <p className="text-sm text-muted-foreground">For companies like DHL, this algorithm minimizes travel distance and time while ensuring timely deliveries.</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2"><Sigma className="h-5 w-5"/>Mathematical Summation</h4>
                    <div className="flex items-start gap-3 pl-4">
                        <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                        <h5 className="font-medium">Scalar Interaction (Clustering)</h5>
                        <p className="text-muted-foreground text-sm">Group delivery points into geographically dense clusters based on their vector proximity.</p>
                        <p className="font-mono text-xs text-primary/80 mt-1">Σ(c₁...cₙ) -&gt; Cluster</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 pl-4">
                        <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                        <h5 className="font-medium">Relational Comparison (Pathfinding)</h5>
                        <p className="text-muted-foreground text-sm">Within each cluster, solve the "Traveling Salesman Problem" by finding the shortest path connecting all points.</p>
                        <p className="font-mono text-xs text-primary/80 mt-1">minimize Σ ||pᵢ₊₁ - pᵢ||</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 pl-4">
                        <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                        <h5 className="font-medium">Adaptive Anticipation (Forecasting)</h5>
                        <p className="text-muted-foreground text-sm">Project future traffic patterns and potential delays based on real-time data for predictive re-routing.</p>
                        <p className="font-mono text-xs text-primary/80 mt-1">ƒ(V_traffic) -&gt; V_future</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 pl-4">
                        <Blend className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                        <h5 className="font-medium">Creative Synthesis (Scheduling)</h5>
                        <p className="text-muted-foreground text-sm">Synthesize all data—clusters, paths, and predictions—into a single, optimized master schedule.</p>
                        <p className="font-mono text-xs text-primary/80 mt-1">blend(clusters, paths, ƒ(V)) -&gt; Schedule</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">How to Use MS Pilot</CardTitle>
            <CardDescription>
              Each tool is a step in the process of algorithmic reasoning. Explore them to deconstruct problems and synthesize solutions.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.title} className="group">
                <Card className="h-full hover:bg-accent/50 transition-colors">
                  <CardHeader className="flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Read the White Paper</CardTitle>
                <CardDescription>Explore the core philosophy behind MS Pilot and the creation of algorithms through vector concepts.</CardDescription>
            </CardHeader>
            <CardContent>
                <Link href="/whitepaper">
                    <Button>
                        <BookText className="mr-2 h-4 w-4" />
                        Read Now
                    </Button>
                </Link>
            </CardContent>
        </Card>

      </main>
    </div>
  )

    

    