
import { AppHeader } from "@/components/app-header";
import ParadoxicalInquiryClient from "./client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sigma, GitCompare, Ruler } from "lucide-react";

export default function ParadoxicalInquiryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Paradoxical Inquiry" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Paradoxical Inquiry</h1>
            <p className="text-muted-foreground">
             Deconstruct a concept to find the opposing ideas held within it, revealing the tension that gives it meaning.
            </p>
          </div>
           <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of opposition: Two opposing ideas are not a conflict to be won, but a tension to be held and transcended.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> A concept can be modeled as a vector containing parallel but opposing internal forces, representing a paradox. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">α ||Vᵢ||</span></p>
            </CardContent>
          </Card>
          
          <div className="grid md:grid-cols-2 gap-6">
            <ParadoxicalInquiryClient />

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Sigma className="h-5 w-5"/>
                        Mathematical Summation
                    </CardTitle>
                    <CardDescription>The core logic of deconstruction.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                        <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium">Concept Definition</h4>
                          <p className="text-muted-foreground text-sm">First, the user's concept is defined as the primary vector (c).</p>
                          <p className="font-mono text-xs text-primary/80 mt-1">Concept -> c</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium">Relational Comparison to Inverse</h4>
                          <p className="text-muted-foreground text-sm">The tool then compares this vector to its direct inverse (c'). By analyzing the relationship between a concept and its opposite, the AI can identify and articulate the core tension that defines the paradox.</p>
                          <p className="font-mono text-xs text-primary/80 mt-1">cos(c, c')</p>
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
