
import { AppHeader } from "@/components/app-header";
import ParadoxicalInquiryClient from "./client";
import { Card, CardContent } from "@/components/ui/card";

export default function ParadoxicalInquiryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Paradoxical Inquiry" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Paradoxical Inquiry</h1>
            <p className="text-muted-foreground">
              Identify and explore inherent paradoxes within user requests to broaden perspectives and find new meaning.
            </p>
          </div>
           <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of opposition: Two opposing ideas are not a conflict to be won, but a tension to be held and transcended.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Dialectical Synthesis: The AI models opposing ideas as vectors (u, v) and measures the conceptual tension using cosine similarity. It then generates a synthesis vector that resolves the initial conflict. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">cos(u, v)</span></p>
            </CardContent>
          </Card>
          <ParadoxicalInquiryClient />
        </div>
      </main>
    </div>
  );
}
