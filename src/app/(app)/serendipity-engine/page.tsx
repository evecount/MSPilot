
'use client';

import React, { useState, useEffect } from 'react';
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Sigma, GitCompare, Blend, BrainCircuit, RefreshCw, Ruler, Sparkles, HelpCircle, Wand2, Loader2, AlertTriangle, FileJson } from "lucide-react";
import { serendipityEngine, type SerendipityEngineOutput } from '@/ai/flows/serendipity-engine';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

const iconMap: { [key: string]: React.ElementType } = {
    Ruler,
    GitCompare,
    Blend,
    Sparkles,
    HelpCircle,
    BrainCircuit,
};

export default function SerendipityEnginePage() {
    const [result, setResult] = useState<SerendipityEngineOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [history, setHistory] = useState<any>(null);
    const { toast } = useToast();

    const fetchHistory = () => {
        if (typeof window !== 'undefined') {
            const allHistory: any = {};
            const keys = [
                'contextualUnderstandingHistory',
                'comparativeAnalysisHistory',
                'creativeSynthesisHistory',
                'adaptiveAnticipationHistory',
                'emergentInquiryHistory',
            ];
            keys.forEach(key => {
                const data = localStorage.getItem(key);
                if (data) {
                    allHistory[key] = JSON.parse(data);
                }
            });
            setHistory(allHistory);
        }
    };
    
    // Fetch history on component mount
    useEffect(() => {
        fetchHistory();
    }, []);

    const handleCompile = async () => {
        if (!history || Object.keys(history).length === 0) {
            toast({
                title: "No History Found",
                description: "Please interact with the other tools first to build up a history.",
                variant: 'destructive'
            });
            return;
        }

        setIsLoading(true);
        setResult(null);

        try {
            const input = { history: JSON.stringify(history, null, 2) };
            const output = await serendipityEngine(input);
            setResult(output);
            toast({
                title: "Algorithm Synthesized!",
                description: "A new insight has emerged from your journey."
            });
        } catch (error) {
            console.error(error);
            toast({
                title: 'Synthesis Failed',
                description: 'Could not generate an algorithm from the current history. Try exploring other tools a bit more!',
                variant: 'destructive'
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    const hasHistory = history && Object.keys(history).length > 0;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Serendipity Engine" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
           <div className="space-y-2">
            <h1 className="text-3xl font-headline">Serendipity Engine</h1>
            <p className="text-muted-foreground">
              This is the culmination of your journey: a compiler that analyzes your entire interaction history across all tools to synthesize a new, emergent algorithm.
            </p>
          </div>
           <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of intention: The most profound discoveries are often made when we are not looking for anything in particular. This is the institutionalized "Aha!" moment.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Constrained Randomness: The system identifies a geometrically distant but minimally related concept, maximizing leverage from minimal contact. <code className="font-mono text-primary p-1 rounded-md bg-background text-xs">argmax(d(c_ref, c_prop)) | cos(θ) > ε</code></p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center gap-2">Algorithm Compiler</CardTitle>
              <CardDescription>
                  Your interactions across the various tools are collected here. Run the compiler to discover the unique algorithm you've been building.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <Button onClick={handleCompile} disabled={isLoading || !hasHistory} className="w-full">
                    {isLoading ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Compiling Your Journey...</>
                    ) : (
                        <><Wand2 className="mr-2 h-4 w-4" /> Synthesize Algorithm</>
                    )}
                </Button>
                {!hasHistory && !isLoading && (
                     <div className="flex items-center gap-4 rounded-md border border-dashed p-4 text-center justify-center">
                        <AlertTriangle className="h-6 w-6 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">No interaction history found. Explore the other tools to begin.</p>
                    </div>
                )}
            </CardContent>
          </Card>
          
          {result && (
            <Card className="animate-fade-in">
                <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2"><Code className="h-6 w-6 text-primary" /> {result.algorithmName}</CardTitle>
                <CardDescription>
                    {result.description}
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2"><Sigma className="h-5 w-5"/>Mathematical Summation</h3>
                    {result.summation.map((step, index) => {
                        const Icon = iconMap[step.icon] || RefreshCw;
                        return (
                            <div key={index} className="flex items-start gap-3 pl-7">
                                <Icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                <div>
                                <h4 className="font-medium">{step.title}</h4>
                                <p className="text-muted-foreground text-sm">{step.description}</p>
                                <p className="font-mono text-xs text-primary/80 mt-1">{step.formula}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
                </CardContent>
            </Card>
          )}

           {history && (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <FileJson className="h-5 w-5" />
                        Interaction History
                    </CardTitle>
                    <CardDescription>The raw data being fed into the compiler.</CardDescription>
                </CardHeader>
                <CardContent>
                    <pre className="text-xs bg-muted p-4 rounded-lg max-h-[300px] overflow-auto">
                        {JSON.stringify(history, null, 2)}
                    </pre>
                </CardContent>
            </Card>
           )}

        </div>
      </main>
    </div>
  );
}
