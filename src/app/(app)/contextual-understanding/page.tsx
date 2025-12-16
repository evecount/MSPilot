
import { AppHeader } from "@/components/app-header";
import ContextualUnderstandingClient from "./client";
import { Card, CardContent } from "@/components/ui/card";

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
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Semantic Decomposition: The AI models text as a matrix of vectors (u, v), decomposing it into its literal components and subtext to construct a multi-layered model of meaning. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">f(x) -> &#123; u, v &#125;</span></p>
            </CardContent>
          </Card>
          <ContextualUnderstandingClient />
        </div>
      </main>
    </div>
  );
}
