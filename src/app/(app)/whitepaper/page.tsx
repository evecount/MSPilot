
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

// A simple markdown to JSX parser for our specific whitepaper format.
function Markdown({ content }: { content: string }) {
  const lines = content.split('\n');
  const elements = [];

  const formatLine = (line: string) => {
    return line
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
      .replace(/`(.*?)`/g, '<code class="font-mono text-primary p-1 rounded-md bg-background text-xs">$1</code>')
      .replace(/cos\(theta\)/g, 'cos(θ)')
      .replace(/u \* v/g, 'u ⋅ v');
  };
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Handle bold text
    line = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>');
    
    // Handle inline code
    line = line.replace(/`(.*?)`/g, '<code class="font-mono text-primary p-1 rounded-md bg-background text-xs">$1</code>');

    if (line.startsWith('# ')) {
      elements.push(<h1 key={i} className="text-3xl font-headline mt-8 mb-4" dangerouslySetInnerHTML={{ __html: formatLine(line.substring(2)) }} />);
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={i} className="text-2xl font-headline mt-6 mb-3" dangerouslySetInnerHTML={{ __html: formatLine(line.substring(3)) }} />);
    } else if (line.startsWith('### ')) {
      elements.push(<h3 key={i} className="text-xl font-headline mt-6 mb-3" dangerouslySetInnerHTML={{ __html: formatLine(line.substring(4)) }} />);
    } else if (line.startsWith('#### ')) {
      elements.push(<h4 key={i} className="text-lg font-headline mt-4 mb-2" dangerouslySetInnerHTML={{ __html: formatLine(line.substring(5)) }} />);
    } else if (line.startsWith('> ')) {
      elements.push(<blockquote key={i} className="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground" dangerouslySetInnerHTML={{ __html: formatLine(line.substring(2)) }} />);
    } else if (line.startsWith('---')) {
      elements.push(<hr key={i} className="my-8" />);
    } else if (line.startsWith('* ')) {
        const listItems = [];
        while (i < lines.length && lines[i].trim().startsWith('* ')) {
            const itemLine = formatLine(lines[i].substring(2));
            listItems.push(<li key={`li-${i}`} dangerouslySetInnerHTML={{ __html: itemLine }}></li>);
            i++;
        }
        i--;
        elements.push(<ul key={`ul-${i}`} className="list-disc pl-5 space-y-2 my-4 text-muted-foreground">{listItems}</ul>);
    } else if (line.match(/^\d+\.\s/)) {
        const listItems = [];
        while (i < lines.length && lines[i].match(/^\d+\.\s/)) {
            const itemLine = formatLine(lines[i].substring(lines[i].indexOf('.') + 2));
            listItems.push(<li key={`li-${i}`} dangerouslySetInnerHTML={{ __html: itemLine }}></li>);
            i++;
        }
        i--;
        elements.push(<ol key={`ol-${i}`} className="list-decimal pl-5 space-y-2 my-4 text-muted-foreground">{listItems}</ol>);
    } else if (line.startsWith('$$')) {
        const mathLine = line.substring(2, line.length - 2)
            .replace(/cos\(theta\)/g, 'cos(θ)')
            .replace(/(\W)\*(\W)/g, '$1⋅$2')
            .replace(/(\w)\s\.\s(\w)/g, '$1 ⋅ $2')
        elements.push(<div key={i} className="font-mono text-center text-lg my-4 p-4 bg-muted rounded-md text-primary break-all" dangerouslySetInnerHTML={{__html: mathLine}}></div>)
    } else if (line.trim().startsWith('|')) {
        const tableRows = [];
        if (i + 1 < lines.length && lines[i+1].includes('---')) {
            const headers = lines[i].split('|').slice(1, -1).map(h => h.trim());
            const rows = [];
            let rowIndex = i + 2;
            while(rowIndex < lines.length && lines[rowIndex].trim().startsWith('|')) {
                rows.push(lines[rowIndex].split('|').slice(1, -1).map(r => formatLine(r.trim())));
                rowIndex++;
            }

            elements.push(
                <div key={i} className="my-4 overflow-x-auto">
                    <table className="min-w-full divide-y divide-border">
                        <thead className="bg-muted/50">
                            <tr>
                                {headers.map((header, index) => (
                                    <th key={index} className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-background divide-y divide-border">
                            {rows.map((row, rIndex) => (
                                <tr key={rIndex}>
                                    {row.map((cell, cellIndex) => (
                                        <td key={cellIndex} className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: cell }}></td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
            i = rowIndex - 1; // Move index past the table
        }
    } else {
      if (line.trim() !== '') {
        elements.push(<p key={i} className="my-4 text-muted-foreground leading-7" dangerouslySetInnerHTML={{ __html: formatLine(line) }} />);
      }
    }
  }

  return <div>{elements}</div>;
}


async function getWhitepaperContent() {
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
            <h1 className="text-4xl font-headline tracking-tight sm:text-5xl">MS Pilot: Exploring Algorithm Creation Through Vector Concepts</h1>
            <p className="text-lg text-muted-foreground">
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
                                    <p className="font-mono text-base md:text-xl text-primary text-center break-all">{brief.math}</p>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    ))}
                </Tabs>
            </CardContent>
           </Card>

          <Card>
            <CardContent className="p-6 md:p-8">
                <div className="prose prose-stone dark:prose-invert max-w-none">
                    <Markdown content={content} />
                </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

    