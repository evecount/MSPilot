
import { AppHeader } from "@/components/app-header";
import EmergentInquiryClient from "./client";
import { Card, CardContent } from "@/components/ui/card";

export default function EmergentInquiryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Emergent Inquiry" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-2xl gap-4">
           <div className="space-y-2">
            <h1 className="text-3xl font-headline">Emergent Inquiry</h1>
            <p className="text-muted-foreground">
              Provide a topic and I will ask the questions. Together, we will build a new knowledge base.
            </p>
          </div>
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of knowledge: The wisest answer is often a better question. Knowledge is not a possession, but an emergent property of curiosity.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Recursive Question Generation: The AI analyzes a topic to identify its core entities and their relationships, then generates questions that probe ambiguities and gaps in the knowledge graph. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">topic -> [q1, q2...]</span></p>
            </CardContent>
          </Card>
          <EmergentInquiryClient />
        </div>
      </main>
    </div>
  );
}
