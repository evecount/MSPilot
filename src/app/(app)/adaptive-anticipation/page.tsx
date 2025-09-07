import { AppHeader } from "@/components/app-header";
import AdaptiveAnticipationClient from "./client";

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
          <AdaptiveAnticipationClient />
        </div>
      </main>
    </div>
  );
}
