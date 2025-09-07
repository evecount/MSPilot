"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Wand2 } from "lucide-react";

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
import { contextualUnderstanding, type ContextualUnderstandingOutput } from "@/ai/flows/contextual-understanding";

const formSchema = z.object({
  userInput: z.string().min(10, {
    message: "Please enter at least 10 characters.",
  }),
});

export default function ContextualUnderstandingClient() {
  const [result, setResult] = useState<ContextualUnderstandingOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userInput: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await contextualUnderstanding(values);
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
            name="userInput"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Text</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter any text, phrase, or feeling you'd like to explore..."
                    className="min-h-[150px] resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Analyze
              </>
            )}
          </Button>
        </form>
      </Form>

      {result && (
        <div className="grid gap-4 md:grid-cols-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Analysis Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Emotional Tone</h3>
                <p className="text-muted-foreground">{result.emotionalTone}</p>
              </div>
              <div>
                <h3 className="font-semibold">Intellectual Nuances</h3>
                <p className="text-muted-foreground">{result.intellectualNuances}</p>
              </div>
              <div>
                <h3 className="font-semibold">Semantic Meaning</h3>
                <p className="text-muted-foreground">{result.semanticMeaning}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
