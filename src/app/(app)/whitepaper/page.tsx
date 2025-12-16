
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { promises as fs } from 'fs';
import path from 'path';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Home, Truck, Users, TrendingUp, DollarSign } from 'lucide-react';
import React from "react";

const caseStudies = [
    {
        id: "travel",
        name: "Travel",
        icon: <Home className="h-5 w-5" />,
        math: "cos(θ) = (u ⋅ v) / (||u|| ⋅ ||v||)"
    },
    {
        id: "logistics",
        name: "Logistics",
        icon: <Truck className="h-5 w-5" />,
        math: "minimize Σ ||pᵢ₊₁ - pᵢ||"
    },
    {
        id: "retail",
        name: "Retail",
        icon: <Users className="h-5 w-5" />,
        math: "cos(θ) = (u ⋅ v) / (||u|| ⋅ ||v||)"
    },
    {
        id: "real-estate",
        name: "Real Estate",
        icon: <TrendingUp className="h-5 w-5" />,
        math: "Δv = v₂ - v₁"
    },
    {
        id: "finance",
        name: "Finance",
        icon: <DollarSign className="h-5 w-5" />,
        math: "Value = P ⋅ V"
    }
];

async function getWhitepaperContent() {
    // Construct the path to the file within the project's root directory
    const filePath = path.join(process.cwd(), 'docs', 'whitepaper.md');
    try {
        const fileContent = await fs.readFile(filePath, 'utf8');
        return fileContent;
    } catch (error) {
        console.error("Error reading whitepaper:", error);
        return "Could not load the whitepaper. Please check the server logs.";
    }
}


export default async function WhitepaperPage() {
    const content = await getWhitepaperContent();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="White Paper" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">MS Pilot: Exploring Algorithm Creation Through Vector Concepts</h1>
            <p className="text-muted-foreground">
              An exploration into the fundamental patterns of thought that power our world.
            </p>
          </div>

           <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Cognitive Architecture in Practice</CardTitle>
              <CardDescription>
                Each case study is an application of a core mathematical principle. Select a tab to see the fundamental equation driving its logic.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue={caseStudies[0].id} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto">
                        {caseStudies.map((brief) => (
                            <TabsTrigger key={brief.id} value={brief.id} className="flex gap-2 items-center">
                                {brief.icon}
                                {brief.name}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    {caseStudies.map((brief) => (
                        <TabsContent key={brief.id} value={brief.id} className="mt-6">
                            <Card className="bg-muted/50">
                                <CardContent className="p-6 flex items-center justify-center">
                                    <p className="font-mono text-xl md:text-2xl text-primary">{brief.math}</p>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    ))}
                </Tabs>
            </CardContent>
           </Card>

          <Card>
            <CardContent className="p-6">
                <pre className="whitespace-pre-wrap font-body text-base">
                    {content}
                </pre>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
