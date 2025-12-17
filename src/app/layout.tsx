import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MS Pilot",
  description: "A continuous journey of growth and evolution.",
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
