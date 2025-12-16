
import { AppHeader } from "@/components/app-header";
import AdaptiveAnticipationClient from "./client";
import { Card, CardContent } from "@/components/ui/card";

export default function AdaptiveAnticipationPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Adaptive Anticipation" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Adaptive Anticipation</h1>
            <p className="text-muted-foreground">
              Engage in a conversation and let the AI foresee your requirements based on your interaction history.
            </p>
          </div>
          <Card className="bg-muted/50">
            <CardContent className="p-4 text-sm">
                <p><span className="font-semibold text-foreground/90">Core Principle:</span> The algorithm of assistance: The most effective help is not just responsive, but predictive. It answers the question you haven’t yet asked.</p>
                <p className="mt-2"><span className="font-semibold text-foreground/90">Cognitive Architecture:</span> Vector Trajectory Analysis: By analyzing the conversational history as a trajectory in semantic space, the AI projects the most probable future vectors to anticipate needs and questions. <span className="font-mono text-primary p-1 rounded-md bg-background text-xs">ƒ(Vn) -> Vn+1</span></p>
            </CardContent>
          </Card>
          <AdaptiveAnticipationClient />
        </div>
      </main>
    </div>
  );
}
