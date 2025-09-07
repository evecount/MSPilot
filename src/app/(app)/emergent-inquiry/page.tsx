import { AppHeader } from "@/components/app-header";
import EmergentInquiryClient from "./client";

export default function EmergentInquiryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Emergent Inquiry" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-2xl gap-4">
          <EmergentInquiryClient />
        </div>
      </main>
    </div>
  );
}
