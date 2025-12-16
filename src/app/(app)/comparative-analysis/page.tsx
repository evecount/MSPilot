
import { AppHeader } from "@/components/app-header";
import ComparativeAnalysisClient from "./client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GitCompare, Ruler, Sigma } from "lucide-react";

export default function ComparativeAnalysisPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Comparative Analysis" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Comparative Analysis</h1>
            <p className="text-muted-foreground">
             Measure the semantic "distance" between two concepts to reveal their hidden relationships.
            </p>
          </div>
           <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of opposition: Two opposing ideas are not a conflict to be won, but a tension to be held and transcended.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> The relationship between two concepts can be understood as the angle between their vectors, measured with cosine similarity. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">cos(u, v)</span></p>
            </CardContent>
          </Card>
          <div className="grid md:grid-cols-2 gap-6">
            <ComparativeAnalysisClient />
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Sigma className="h-5 w-5"/>
                        Mathematical Summation
                    </CardTitle>
                    <CardDescription>The core logic of relational measurement.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                        <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium">Concept Definition</h4>
                          <p className="text-muted-foreground text-sm">Each concept is first defined as a vector (u and v) in a high-dimensional space using Dimensional Analysis.</p>
                          <p className="font-mono text-xs text-primary/80 mt-1">Concept A -&gt; u, Concept B -&gt; v</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium">Relational Measurement</h4>
                          <p className="text-muted-foreground text-sm">The cosine similarity is calculated to measure the angle between the two vectors. A score of 1 means they are identical, 0 means they are unrelated (orthogonal), and -1 means they are opposites.</p>
                          <p className="font-mono text-xs text-primary/80 mt-1">cos(u, v) = (u ⋅ v) / (||u|| ⋅ ||v||)</p>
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
