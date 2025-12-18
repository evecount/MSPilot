import type { Metadata } from "next";
import "./globals.css";
import { AppSidebar } from "@/components/app-sidebar";

export const metadata: Metadata = {
  title: "MS Pilot | Gwendalynn Lim | Quantum Resilience Speaker & Consultant",
  description: "An interactive platform for algorithm design by Gwendalynn Lim, a speaker, presenter, and consultant on quantum resilience, computational theory, and vector concepts. Ideal for researchers, investors, and mathematicians.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
          {children}
      </body>
    </html>
  );
}
