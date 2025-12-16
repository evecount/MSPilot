
import { AppHeader } from "@/components/app-header";
import ContextualUnderstandingClient from "./client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sigma, BrainCircuit, GitCompare } from "lucide-react";

export default function ContextualUnderstandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Contextual Understanding" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Contextual Understanding</h1>
            <p className="text-muted-foreground">
              Analyze user input to derive semantic meaning, understanding the emotional and intellectual nuances behind the words.
            </p>
          </div>
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of meaning: Language is both specific and ambiguous. A word is a point, but its meaning is a landscape.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Semantic Decomposition: The AI models text as a matrix of vectors (u, v), decomposing it into its literal components and subtext to construct a multi-layered model of meaning. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">{'f(x) -> { u, v }'}</span></p>
            </CardContent>
          </Card>
          <div className="grid md:grid-cols-2 gap-6">
            <ContextualUnderstandingClient />
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Sigma className="h-5 w-5"/>
                        Mathematical Summation
                    </CardTitle>
                    <CardDescription>The core logic of semantic deconstruction.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                        <BrainCircuit className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium">Semantic Decomposition</h4>
                          <p className="text-muted-foreground text-sm">The user provides text (x), which is decomposed into two distinct vectors: the literal meaning (u) and the emotional/intellectual subtext (v).</p>
                          <p className="font-mono text-xs text-primary/80 mt-1">f(x) -&gt; {'{ u, v }'}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium">Relational Comparison</h4>
                          <p className="text-muted-foreground text-sm">The tool analyzes the relationship (e.g., angle, distance) between the literal vector (u) and the subtext vector (v) to identify nuances like sarcasm or irony, where the vectors might be orthogonal or opposed.</p>
                          <p className="font-mono text-xs text-primary/80 mt-1">cos(u, v)</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
