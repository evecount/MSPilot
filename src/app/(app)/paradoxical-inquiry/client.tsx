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
import { paradoxicalInquiry, type ParadoxicalInquiryOutput } from "@/ai/flows/paradoxical-inquiry";

const formSchema = z.object({
  request: z.string().min(10, {
    message: "Please enter at least 10 characters.",
  }),
});

export default function ParadoxicalInquiryClient() {
  const [result, setResult] = useState<ParadoxicalInquiryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      request: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await paradoxicalInquiry(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: "An error occurred.",
        description: "Failed to get inquiry. Please try again.",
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
            name="request"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Request or Idea</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe a goal, a desire, or a contradiction you're pondering..."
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
                Exploring...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Explore Paradox
              </>
            )}
          </Button>
        </form>
      </Form>

      {result && (
        <div className="grid gap-4 md:grid-cols-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Paradox Exploration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Identified Paradox</h3>
                <p className="text-muted-foreground">{result.paradoxIdentification}</p>
              </div>
              <div>
                <h3 className="font-semibold">Exploration & New Perspectives</h3>
                <p className="text-muted-foreground">{result.paradoxExploration}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
