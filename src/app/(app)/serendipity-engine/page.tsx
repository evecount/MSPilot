
import { AppHeader } from "@/components/app-header";
import SerendipityEngineClient from "./client";
import { Card, CardContent } from "@/components/ui/card";

export default function SerendipityEnginePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Serendipity Engine" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-2xl gap-4">
           <div className="space-y-2">
            <h1 className="text-3xl font-headline">Serendipity Engine</h1>
            <p className="text-muted-foreground">
              Spin the wheel to generate a random topic. I will start the conversation.
            </p>
          </div>
           <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of intention: The most profound discoveries are often made when we are not looking for anything in particular.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Constrained Randomness: The AI initiates a conversation from a randomly selected (but curated) topic, providing a structured starting point for unstructured, serendipitous exploration. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">rand(topics)</span></p>
            </CardContent>
          </Card>
          <SerendipityEngineClient />
        </div>
      </main>
    </div>
  );
}
