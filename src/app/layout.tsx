
import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import Script from 'next/script';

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
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16"/>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-5388RYQQLD"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-5388RYQQLD');
          `}
        </Script>
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
