
import { AppHeader } from "@/components/app-header";
import EmergentInquiryClient from "./client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, GitCompare, HelpCircle, Ruler, Sigma, Layers, Repeat } from "lucide-react";

export default function EmergentInquiryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Emergent Inquiry" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Emergent Inquiry</h1>
            <p className="text-muted-foreground">
              This is not a simple Q&A. Provide a topic, and I will ask questions. Our dialogue—the history of our exchange—will shape a new, shared knowledge base together. Future answers are shaped by previous questions.
            </p>
          </div>
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of knowledge: The wisest answer is often a better question. Knowledge is not a possession, but an emergent property of a shared, evolving dialogue.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Asking the right questions helps define the boundaries and relationships within a vector space. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">topic -> [q1, q2...]</span></p>
            </CardContent>
          </Card>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Inquiry Tool</CardTitle>
                        <CardDescription>
                            Provide a topic to begin our dialogue. Your answers shape my next questions.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <EmergentInquiryClient />
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1 space-y-8">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <Sigma className="h-5 w-5"/>
                            Mathematical Summation
                        </CardTitle>
                        <CardDescription>The core logic of structured inquiry.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-3">
                            <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Topic Vectorization</h4>
                              <p className="text-muted-foreground text-sm">The user's topic is mapped to a vector (c) within the AI's high-dimensional knowledge space (Rⁿ).</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">topic -> c in Rⁿ</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Gap & Analogy Analysis</h4>
                              <p className="text-muted-foreground text-sm">The system compares the topic vector (c) to known vectors (v) to find both conceptual gaps (low similarity) and strong analogies (high similarity), understanding what is unknown and what is related.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">cos(c, v)</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Initial Question Generation</h4>
                              <p className="text-muted-foreground text-sm">The AI generates questions (q) to either probe identified gaps directly or to transfer relevant questions from analogous concepts, turning both ambiguity and similarity into paths for inquiry.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">Σ(c, Rⁿ, cos(θ)) -> [q₁, q₂, ...]</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-3">
                            <Repeat className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Iterative Refinement</h4>
                              <p className="text-muted-foreground text-sm">Each answer from the user updates the context (n). The entire process repeats, generating a new, more refined set of questions (q^(n+1)) that builds upon the shared history.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">Σ(c+n, Rⁿ, cos(θ)) -> qⁿ⁺¹</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <Layers className="h-5 w-5"/>
                            Deeper Abstraction
                        </CardTitle>
                        <CardDescription>Relational Fingerprinting.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="flex items-start gap-3">
                            <BrainCircuit className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">Vectors of Similarities</h4>
                              <p className="text-muted-foreground text-sm">The set of all cosine similarity scores between our topic vector (c) and every other vector in the knowledge space (Rⁿ) forms a new, higher-order vector. This "relational fingerprint" doesn't just place the concept, it describes its unique relationship to everything else, much like a CNN feature map.</p>
                              <p className="font-mono text-xs text-primary/80 mt-1">[cos(c,v₁), cos(c,v₂)...] -> V_relational</p>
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
