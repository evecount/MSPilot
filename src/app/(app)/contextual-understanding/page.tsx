import { AppHeader } from "@/components/app-header";
import ContextualUnderstandingClient from "./client";

export default function ContextualUnderstandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Contextual Understanding" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Contextual Understanding</h1>
            <p className="text-muted-foreground">
              Analyze user input to derive semantic meaning, understanding the emotional and intellectual nuances behind the words.
            </p>
          </div>
          <ContextualUnderstandingClient />
        </div>
      </main>
    </div>
  );
}
