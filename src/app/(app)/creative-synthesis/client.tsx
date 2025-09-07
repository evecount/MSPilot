"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Wand2, Plus, X, Lightbulb, GalleryVertical, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { creativeSynthesis, type CreativeSynthesisOutput } from "@/ai/flows/creative-synthesis";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  concepts: z.array(z.object({ value: z.string().min(1, "Concept cannot be empty.") })).min(2, "At least two concepts are required."),
  synthesisType: z.enum(['idea', 'artwork', 'story']),
});

export default function CreativeSynthesisClient() {
  const [result, setResult] = useState<CreativeSynthesisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      concepts: [{ value: "" }, { value: "" }],
      synthesisType: "idea",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "concepts",
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const concepts = values.concepts.map(c => c.value);
      const output = await creativeSynthesis({ concepts, synthesisType: values.synthesisType });
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: "An error occurred.",
        description: "Failed to get synthesis. Please try again.",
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
          <div className="space-y-2">
            <FormLabel>Concepts to Synthesize</FormLabel>
            {fields.map((field, index) => (
              <FormField
                key={field.id}
                control={form.control}
                name={`concepts.${index}.value`}
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center gap-2">
                      <FormControl>
                        <Input placeholder={`Concept ${index + 1}...`} {...field} />
                      </FormControl>
                      {fields.length > 2 && (
                        <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => append({ value: "" })}>
              <Plus className="mr-2 h-4 w-4" />
              Add Concept
            </Button>
          </div>

           <FormField
            control={form.control}
            name="synthesisType"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Synthesis Type</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col md:flex-row gap-4"
                  >
                    <FormItem className="flex-1">
                      <FormControl>
                        <RadioGroupItem value="idea" id="idea" className="peer sr-only" />
                      </FormControl>
                      <FormLabel htmlFor="idea" className={cn("flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground", field.value === 'idea' && 'border-primary')}>
                        <Lightbulb className="mb-3 h-6 w-6" />
                        Idea
                      </FormLabel>
                    </FormItem>
                     <FormItem className="flex-1">
                      <FormControl>
                        <RadioGroupItem value="artwork" id="artwork" className="peer sr-only" />
                      </FormControl>
                       <FormLabel htmlFor="artwork" className={cn("flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground", field.value === 'artwork' && 'border-primary')}>
                        <GalleryVertical className="mb-3 h-6 w-6" />
                        Artwork
                      </FormLabel>
                    </FormItem>
                     <FormItem className="flex-1">
                      <FormControl>
                        <RadioGroupItem value="story" id="story" className="peer sr-only" />
                      </FormControl>
                       <FormLabel htmlFor="story" className={cn("flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground", field.value === 'story' && 'border-primary')}>
                        <BookOpen className="mb-3 h-6 w-6" />
                        Story
                      </FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Synthesizing...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Synthesize
              </>
            )}
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="font-headline">{result.title}</CardTitle>
              <CardDescription>A synthesis of the provided concepts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 whitespace-pre-wrap">
               <div>
                <h3 className="font-semibold">Creative Synthesis</h3>
                <p className="text-muted-foreground">{result.synthesis}</p>
              </div>
              <div>
                <h3 className="font-semibold">Explanation</h3>
                <p className="text-muted-foreground">{result.explanation}</p>
              </div>
            </CardContent>
          </Card>
      )}
    </div>
  );
}
