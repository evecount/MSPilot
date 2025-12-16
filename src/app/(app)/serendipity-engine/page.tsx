import { AppHeader } from "@/components/app-header";
import SerendipityEngineClient from "./client";

export default function SerendipityEnginePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Serendipity Engine" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-2xl gap-4">
           <div className="space-y-2">
            <h1 className="text-3xl font-headline">Serendipity Engine</h1>
            <p className="text-muted-foreground">
              Spin the wheel to generate a random topic. I will start the conversation.
            </p>
          </div>
          <SerendipityEngineClient />
        </div>
      </main>
    </div>
  );
}
