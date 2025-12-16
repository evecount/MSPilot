
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { promises as fs } from 'fs';
import path from 'path';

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
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">MS Pilot: Exploring Algorithm Creation Through Vector Concepts</h1>
            <p className="text-muted-foreground">
              An exploration into the fundamental patterns of thought that power our world.
            </p>
          </div>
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
