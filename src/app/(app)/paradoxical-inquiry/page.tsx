import { AppHeader } from "@/components/app-header";
import ParadoxicalInquiryClient from "./client";

export default function ParadoxicalInquiryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Paradoxical Inquiry" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Paradoxical Inquiry</h1>
            <p className="text-muted-foreground">
              Identify and explore inherent paradoxes within user requests to broaden perspectives and find new meaning.
            </p>
          </div>
          <ParadoxicalInquiryClient />
        </div>
      </main>
    </div>
  );
}
