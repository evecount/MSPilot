
import { AppHeader } from "@/components/app-header";
import DimensionalAnalysisClient from "./client";
import { Card, CardContent } from "@/components/ui/card";

export default function DimensionalAnalysisPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Dimensional Analysis" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Dimensional Analysis</h1>
            <p className="text-muted-foreground">
              Explore how language can be mapped to a high-dimensional space, where distance and direction define meaning.
            </p>
          </div>
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of space: Every word, concept, or idea can be mapped to a point in a high-dimensional space. The distance and direction between these points define their relationships.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Vector Embedding & Projection: The AI embeds text into a high-dimensional vector space (R^n) and allows for the exploration of these embeddings, revealing semantic proximity and conceptual relationships. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">x -> Rⁿ</span></p>
            </CardContent>
          </Card>
          <DimensionalAnalysisClient />
        </div>
      </main>
    </div>
  );
}
