import { AppHeader } from "@/components/app-header";
import CreativeSynthesisClient from "./client";

export default function CreativeSynthesisPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Creative Synthesis" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Creative Synthesis</h1>
            <p className="text-muted-foreground">
              Combine distinct concepts to generate novel ideas, artwork, or stories. Witness the emergence of creativity.
            </p>
          </div>
          <CreativeSynthesisClient />
        </div>
      </main>
    </div>
  );
}
