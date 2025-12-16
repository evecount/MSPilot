
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams } from "next/navigation";
import { Loader2, Wand2, ArrowRight, ArrowLeftRight, ArrowLeft, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { comparativeAnalysis, type ComparativeAnalysisInput, type ComparativeAnalysisOutput } from "@/ai/flows/comparative-analysis";
import { Progress } from "@/components/ui/progress";

const formSchema = z.object({
  conceptA: z.string().min(3, { message: "Please enter a concept." }),
  conceptB: z.string().min(3, { message: "Please enter a concept." }),
});

const getSimilarityColor = (score: number) => {
  if (score > 0.8) return 'text-green-500';
  if (score > 0.2) return 'text-green-400';
  if (score > -0.2) return 'text-yellow-500';
  if (score > -0.8) return 'text-orange-500';
  return 'text-red-500';
};

const getInterpretationIcon = (score: number) => {
  if (score > 0.8) return <ArrowRight className="h-5 w-5" />; // Same Direction
  if (score > -0.2) return <ArrowUpRight className="h-5 w-5" />; // Orthogonal
  return <ArrowLeftRight className="h-5 w-5" />; // Opposite Directions
};

export default function ComparativeAnalysisClient() {
  const [result, setResult] = useState<ComparativeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      conceptA: "",
      conceptB: "",
    },
  });

  // We are removing this useEffect to keep the tool siloed
  // useEffect(() => {
  //   const conceptAParam = searchParams.get('conceptA');
  //   const conceptBParam = searchParams.get('conceptB');
  //   if (conceptAParam && conceptBParam) {
  //     form.setValue('conceptA', conceptAParam);
  //     form.setValue('conceptB', conceptBParam);
  //     onSubmit({ conceptA: conceptAParam, conceptB: conceptBParam });
  //   }
  // }, [searchParams, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await comparativeAnalysis(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: "An error occurred.",
        description: "Failed to get analysis. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Comparison Tool</CardTitle>
                <CardDescription>Enter two concepts to measure their semantic relationship.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="conceptA"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Concept A</FormLabel>
                            <FormControl>
                            <Textarea
                                placeholder="e.g., 'Ship a tomato from Peru to France'"
                                className="min-h-[100px] resize-none"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="conceptB"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Concept B</FormLabel>
                            <FormControl>
                            <Textarea
                                placeholder="e.g., 'Bring a book from Manhattan to the Bronx'"
                                className="min-h-[100px] resize-none"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                        <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                        </>
                    ) : (
                        <>
                        <Wand2 className="mr-2 h-4 w-4" />
                        Compare Concepts
                        </>
                    )}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
      
        {result && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="font-headline">Analysis Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-medium text-muted-foreground">Cosine Similarity</h3>
                    <p className={`font-mono text-lg font-bold ${getSimilarityColor(result.cosineSimilarity)}`}>
                        {result.cosineSimilarity.toFixed(4)}
                    </p>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <ArrowLeft className="h-5 w-5 text-red-500" />
                    <Progress value={(result.cosineSimilarity + 1) / 2 * 100} className="flex-1" />
                    <ArrowRight className="h-5 w-5 text-green-500" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <Card className="p-4">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-center gap-2">
                     {getInterpretationIcon(result.cosineSimilarity)}
                    Geometric Interpretation
                  </CardTitle>
                  <CardContent className="p-0 pt-2">
                    <p className="font-semibold">{result.interpretation}</p>
                  </CardContent>
                </Card>
                <Card className="p-4">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Coherence Outcome</CardTitle>
                  <CardContent className="p-0 pt-2">
                    <p className="font-semibold">{result.coherenceOutcome}</p>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="font-semibold">Explanation</h3>
                <p className="text-muted-foreground text-sm whitespace-pre-wrap">{result.explanation}</p>
              </div>
            </CardContent>
          </Card>
        )}
    </div>
  );
}
