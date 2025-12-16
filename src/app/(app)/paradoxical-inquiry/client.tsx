
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Wand2, GitCompare } from "lucide-react";
import { useSearchParams } from 'next/navigation';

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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { comparativeAnalysis, type ComparativeAnalysisOutput } from "@/ai/flows/comparative-analysis";
import Link from "next/link";


const formSchema = z.object({
  concept: z.string().min(3, { message: "Please enter a concept." }),
});

export default function ParadoxicalInquiryClient() {
  const [result, setResult] = useState<ComparativeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      concept: "",
    },
  });
  
  useEffect(() => {
    const conceptParam = searchParams.get('concept');
    if (conceptParam) {
      form.setValue('concept', conceptParam);
      // Automatically submit the form if the concept is from the query param
      onSubmit({ concept: conceptParam });
    }
  }, [searchParams, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      // For this tool, we are reusing the comparativeAnalysis flow.
      // We will ask it to compare the concept with its direct opposite.
      const output = await comparativeAnalysis({
        conceptA: values.concept,
        conceptB: `The exact opposite of: ${values.concept}`
      });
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
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="concept"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Concept to Deconstruct</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., 'Creative Freedom'"
                    className="min-h-[100px] resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Deconstructing...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Find The Paradox
              </>
            )}
          </Button>
        </form>
      </Form>
      
      {result && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="font-headline">Paradox Found</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
                <p className="text-sm text-muted-foreground">The core tension within <span className="font-semibold text-foreground">"{form.getValues('concept')}"</span> can be seen as a relationship between these two opposing poles:</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4">
                    <CardHeader className="p-0">
                        <CardTitle className="text-lg font-headline">Concept A</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 pt-2">
                        <p className="text-muted-foreground">{result.conceptA}</p>
                    </CardContent>
                </Card>
                <Card className="p-4">
                    <CardHeader className="p-0">
                        <CardTitle className="text-lg font-headline">Concept B</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 pt-2">
                        <p className="text-muted-foreground">{result.conceptB}</p>
                    </CardContent>
                </Card>
            </div>
             <div>
              <h3 className="font-semibold">Explanation of the Paradox</h3>
              <p className="text-muted-foreground text-sm whitespace-pre-wrap">{result.explanation}</p>
            </div>
            <div className="border-t pt-4">
                <Button asChild variant="outline">
                    <Link href={`/comparative-analysis?conceptA=${encodeURIComponent(result.conceptA)}&conceptB=${encodeURIComponent(result.conceptB)}`}>
                        <GitCompare className="mr-2 h-4 w-4" />
                        Analyze these concepts in Comparative Analysis
                    </Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
