
import { AppHeader } from "@/components/app-header";
import DimensionalAnalysisClient from "./client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Ruler, Sigma, GitCompare, Minus } from "lucide-react";

export default function DimensionalAnalysisPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Dimensional Analysis" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Dimensional Analysis</h1>
            <p className="text-muted-foreground">
              How is making a burger faster the same as improving car manufacturing efficiency? Both are assembly line optimizations. This tool reveals the hidden algorithmic unity between two seemingly unrelated problems.
            </p>
          </div>
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of space: Any concept can be mapped to a point in a high-dimensional space. The distance and direction between these points define their relationship.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> The "entanglement" between two concepts is the magnitude of the difference between their vectors. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">|| v - u ||</span></p>
            </CardContent>
          </Card>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="lg:col-span-2">
                <DimensionalAnalysisClient />
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <Sigma className="h-5 w-5"/>
                            Mathematical Summation
                        </CardTitle>
                        <CardDescription>The core logic of measuring structural similarity.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-3">
                            <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Concept-to-Vector Mapping</h4>
                              <p className="text-muted-foreground text-sm">Two different problems are mapped to vectors (u and v) in the same high-dimensional space, abstracting them into pure structure.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">Problem A -> u; Problem B -> v</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Difference Vector Calculation</h4>
                              <p className="text-muted-foreground text-sm">A new vector (d) is created by subtracting one problem vector from the other, representing the total difference between them.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">d = v - u</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Minus className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Magnitude Calculation (Entanglement)</h4>
                              <p className="text-muted-foreground text-sm">The magnitude (or Euclidean norm) of the difference vector is calculated. A smaller magnitude means the problems are structurally similar, or "entangled." A score of 0 means they are identical.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">Entanglement = ||d||</p>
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
