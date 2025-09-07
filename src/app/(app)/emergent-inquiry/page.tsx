import { AppHeader } from "@/components/app-header";
import EmergentInquiryClient from "./client";

export default function EmergentInquiryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Emergent Inquiry" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Emergent Inquiry</h1>
            <p className="text-muted-foreground">
              Provide a topic and I will ask the questions. Together, we will build a new knowledge base.
            </p>
          </div>
          <EmergentInquiryClient />
        </div>
      </main>
    </div>
  );
}
