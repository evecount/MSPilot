import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MS Pilot: The Algorithm Design Engine",
  description: "An interactive platform for algorithm design, exploration, and synthesis. Ideal for students, lecturers, researchers, investors, and mathematicians exploring vector concepts, computational theory, and novel problem-solving.",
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
