
import { AppHeader } from "@/components/app-header";
import CreativeSynthesisClient from "./client";
import { Card, CardContent } from "@/components/ui/card";

export default function CreativeSynthesisPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Creative Synthesis" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Creative Synthesis</h1>
            <p className="text-muted-foreground">
              Combine distinct concepts to generate novel ideas, artwork, or stories. Witness the emergence of creativity.
            </p>
          </div>
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of novelty: True creation is not making something from nothing, but seeing the hidden connection between existing things.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Conceptual Blending: The AI maps the properties of multiple, disparate concepts onto a new, unified conceptual space, generating a novel entity that inherits traits from all parents. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">blend(c1, c2)</span></p>
            </CardContent>
          </Card>
          <CreativeSynthesisClient />
        </div>
      </main>
    </div>
  );
}
