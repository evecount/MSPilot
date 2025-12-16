
import { AppHeader } from "@/components/app-header";
import DimensionalAnalysisClient from "./client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Ruler, Sigma } from "lucide-react";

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
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Any concept can be represented as a point in a high-dimensional vector space. This is the foundation. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">x -> Rⁿ</span></p>
            </CardContent>
          </Card>
          <div className="grid md:grid-cols-2 gap-6">
            <DimensionalAnalysisClient />
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Sigma className="h-5 w-5"/>
                        Mathematical Summation
                    </CardTitle>
                    <CardDescription>The core logic of concept definition.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                        <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium">Concept-to-Vector Mapping</h4>
                          <p className="text-muted-foreground text-sm">The user provides text (x), which represents a concept. The tool analyzes its semantic properties and maps it to a point in a high-dimensional space (Rⁿ), producing a vector. In this simplified tool, it's a 5-dimensional vector.</p>
                          <p className="font-mono text-xs text-primary/80 mt-1">x -&gt; R⁵</p>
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
