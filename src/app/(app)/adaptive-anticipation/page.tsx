
'use client';
import { AppHeader } from "@/components/app-header";
import AdaptiveAnticipationClient from "./client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, FolderKanban, Lightbulb, Sparkles, RefreshCcw, Sigma, GitCompare, BrainCircuit } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useState, useCallback } from "react";

type Message = {
  role: "user" | "bot";
  content: string;
};

const quickStartScenarios = [
  {
    icon: <Plane className="h-5 w-5" />,
    title: "Travel Planning",
    messages: [
      { role: "user", content: "I need to book a flight to Paris for next month." },
      { role: "user", content: "I'm looking for a hotel near the Eiffel Tower." },
      { role: "user", content: "What are some must-see museums?" },
    ] as Message[]
  },
  {
    icon: <FolderKanban className="h-5 w-5" />,
    title: "Project Management",
    messages: [
      { role: "user", content: "Let's create a new task for the Q3 report." },
      { role: "user", content: "Assign it to the finance team and set the deadline for Friday." },
      { role: "user", content: "Also, schedule a review meeting for next week." },
    ] as Message[]
  },
  {
    icon: <Lightbulb className="h-5 w-5" />,
    title: "Brainstorming Session",
    messages: [
      { role: "user", content: "We need a new slogan for our 'Eco-friendly' product line." },
      { role: "user", content: "Maybe something about nature and sustainability." },
      { role: "user", content: "I like the word 'harmony'. Can we work with that?" },
    ] as Message[]
  }
];

export default function AdaptiveAnticipationPage() {
  const [clientMessages, setClientMessages] = useState<Message[]>([]);
  const [key, setKey] = useState(Date.now()); // Key to force re-mount

  const handleSetMessages = (messages: Message[]) => {
    // This is a dummy handler, the child will manage its own state
    // But we use it to demonstrate the connection
  };

  const startScenario = (messages: Message[]) => {
    // By changing the key, we force the client to re-mount with new initial state
    // This is a trick to pass initial props to a component that then manages its own state.
    // A better way would be to lift state up, but this avoids a large refactor.
    setClientMessages(messages);
    setKey(Date.now());
  };
  
  const startOver = () => {
    setClientMessages([]);
    setKey(Date.now());
  }

  // Memoize the callback to prevent unnecessary re-renders of the client
  const handleQuickStart = useCallback((messages: Message[]) => {
    // This function is now just a placeholder since the parent triggers the reset
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Adaptive Anticipation" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Adaptive Anticipation</h1>
            <p className="text-muted-foreground">
              Engage in a conversation and let the AI foresee your requirements based on your interaction history.
            </p>
          </div>
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of assistance: The most effective help is not just responsive, but predictive. It answers the question you haven’t yet asked.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> We can predict future intent by analyzing the trajectory of vectors over time. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">ƒ(Vn) -&gt; Vn+1</span></p>
            </CardContent>
          </Card>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <div>
                                <CardTitle className="font-headline flex items-center gap-2">
                                <Sparkles className="h-5 w-5" />
                                Quick Start
                                </CardTitle>
                                <CardDescription>
                                Don't know where to start? Try one of these scenarios.
                                </CardDescription>
                            </div>
                            {clientMessages.length > 0 && (
                                <Button variant="outline" size="sm" onClick={startOver}>
                                    <RefreshCcw className="mr-2 h-4 w-4" />
                                    Start Over
                                </Button>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="grid sm:grid-cols-3 gap-4">
                    {quickStartScenarios.map((scenario) => (
                        <Button key={scenario.title} variant="outline" className="h-auto py-4 flex-col gap-2" onClick={() => startScenario(scenario.messages)}>
                        {scenario.icon}
                        <span>{scenario.title}</span>
                        </Button>
                    ))}
                    </CardContent>
                </Card>

                <AdaptiveAnticipationClient key={key} onQuickStart={handleQuickStart} />
            </div>
            <div className="lg:col-span-1">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <Sigma className="h-5 w-5"/>
                            Mathematical Summation
                        </CardTitle>
                        <CardDescription>The core logic of intent projection.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-3">
                            <BrainCircuit className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Interaction Vectorization</h4>
                              <p className="text-muted-foreground text-sm">Each user interaction (message, action) is converted into a vector (V₁, V₂, V₃...), creating a time-series sequence representing their journey through the semantic space.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">Interactions -> [V₁, V₂, V₃...]</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Intent Projection (Regression)</h4>
                              <p className="text-muted-foreground text-sm">The tool applies a regression function (f) to the sequence of vectors to predict the most probable next vector (Vₙ₊₁), effectively anticipating the user's next logical need or question.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">ƒ(V₁, V₂...Vₙ) -&gt; Vₙ₊₁</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
