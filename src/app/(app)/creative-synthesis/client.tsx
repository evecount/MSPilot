
"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Wand2, Plus, X, Lightbulb, GalleryVertical, BookOpen, History, Trash2, MessageSquarePlus } from "lucide-react";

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
import { creativeSynthesis, type CreativeSynthesisInput, type CreativeSynthesisOutput } from "@/ai/flows/creative-synthesis";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  concepts: z.array(z.object({ value: z.string().min(1, "Concept cannot be empty.") })).min(2, "At least two concepts are required."),
  synthesisType: z.enum(['idea', 'artwork', 'story']),
});

type HistoryItem = {
  id: string;
  input: CreativeSynthesisInput;
  output: CreativeSynthesisOutput;
  timestamp: string;
  feedback?: {
    emoji: string | null;
    text: string;
  };
}

const feedbackEmojis = ["👍", "👎", "🤯", "🤔", "😂"];

export default function CreativeSynthesisClient() {
  const [result, setResult] = useState<CreativeSynthesisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [feedbackText, setFeedbackText] = useState("");

  useEffect(() => {
    const storedHistory = localStorage.getItem("creativeSynthesisHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const saveToHistory = (input: CreativeSynthesisInput, output: CreativeSynthesisOutput) => {
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      input,
      output,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("creativeSynthesisHistory", JSON.stringify(updatedHistory));
  };
  
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("creativeSynthesisHistory");
    toast({
      title: "History Cleared",
      description: "Your creative synthesis history has been cleared.",
    });
  }

  const handleFeedback = (id: string, emoji: string | null, text: string) => {
    const updatedHistory = history.map(item => {
      if (item.id === id) {
        const isSameEmoji = item.feedback?.emoji === emoji;
        return { 
          ...item, 
          feedback: isSameEmoji && !text && !item.feedback?.text ? undefined : { 
            emoji: isSameEmoji && !text && !item.feedback?.text ? null : emoji, 
            text 
          } 
        };
      }
      return item;
    });
    setHistory(updatedHistory);
    localStorage.setItem("creativeSynthesisHistory", JSON.stringify(updatedHistory));
    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback!",
    });
    setFeedbackText("");
  };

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
      const input = { concepts, synthesisType: values.synthesisType };
      const output = await creativeSynthesis(input);
      setResult(output);
      saveToHistory(input, output);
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
      <Card>
        <CardHeader>
            <CardTitle>Synthesis Tool</CardTitle>
            <CardDescription>Enter two or more concepts to generate a novel creation.</CardDescription>
        </CardHeader>
        <CardContent>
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
                        className="grid grid-cols-3 gap-4"
                        >
                        <FormItem>
                            <FormControl>
                            <RadioGroupItem value="idea" id="idea" className="peer sr-only" />
                            </FormControl>
                            <FormLabel htmlFor="idea" className={cn("flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground", field.value === 'idea' && 'border-primary')}>
                            <Lightbulb className="mb-3 h-6 w-6" />
                            Idea
                            </FormLabel>
                        </FormItem>
                        <FormItem>
                            <FormControl>
                            <RadioGroupItem value="artwork" id="artwork" className="peer sr-only" />
                            </FormControl>
                            <FormLabel htmlFor="artwork" className={cn("flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground", field.value === 'artwork' && 'border-primary')}>
                            <GalleryVertical className="mb-3 h-6 w-6" />
                            Artwork
                            </FormLabel>
                        </FormItem>
                        <FormItem>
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

                <Button type="submit" disabled={isLoading} className="w-full">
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
        </CardContent>
      </Card>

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
      
      {history.length > 0 && (
          <Card>
            <CardHeader>
               <div className="flex justify-between items-center">
                <CardTitle className="font-headline flex items-center gap-2">
                  <History className="h-5 w-5" />
                  History
                </CardTitle>
                <Button variant="ghost" size="icon" onClick={clearHistory}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription>
                Review your past syntheses and provide feedback.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                <Accordion type="single" collapsible>
                  {history.map((item) => (
                    <AccordionItem value={item.id} key={item.id}>
                      <AccordionTrigger>
                         <div className="text-sm text-left flex items-center gap-2">
                           {item.feedback?.emoji && <span className="text-lg">{item.feedback.emoji}</span>}
                            <div className="flex-1">
                                <p className="font-medium truncate">{item.output.title}</p>
                                <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                            </div>
                          </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-sm">Concepts</h4>
                          <p className="text-sm text-muted-foreground">{item.input.concepts.join(', ')}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">Creative Synthesis ({item.input.synthesisType})</h4>
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{item.output.synthesis}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">Explanation</h4>
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{item.output.explanation}</p>
                        </div>
                        {item.feedback?.text && (
                          <div>
                            <h4 className="font-semibold text-sm">Your Feedback</h4>
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{item.feedback.text}</p>
                          </div>
                        )}
                        <div className="flex items-center gap-2 pt-2 border-t">
                          <p className="text-xs text-muted-foreground">Rate this response:</p>
                           <Popover>
                            <PopoverTrigger asChild>
                               <Button variant="ghost" size="icon">
                                <MessageSquarePlus className="h-4 w-4" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80">
                               <div className="grid gap-4">
                                <div className="space-y-2">
                                  <h4 className="font-medium leading-none">Provide Feedback</h4>
                                  <p className="text-sm text-muted-foreground">
                                    Help me learn by rating this response.
                                  </p>
                                </div>
                                 <div className="flex items-center gap-2">
                                  {feedbackEmojis.map(emoji => (
                                    <Button 
                                      key={emoji}
                                      variant={item.feedback?.emoji === emoji ? 'secondary' : 'ghost'} 
                                      size="icon" 
                                      onClick={() => handleFeedback(item.id, emoji, item.feedback?.text || "")}
                                      className="text-lg"
                                    >
                                      {emoji}
                                    </Button>
                                  ))}
                                </div>
                                <Textarea 
                                  placeholder="Provide additional details..."
                                  defaultValue={item.feedback?.text}
                                  onChange={(e) => setFeedbackText(e.target.value)}
                                />
                                <Button onClick={() => handleFeedback(item.id, item.feedback?.emoji || null, feedbackText)}>
                                  Submit
                                </Button>
                              </div>
                            </PopoverContent>
                          </Popover>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </ScrollArea>
            </CardContent>
          </Card>
        )}
    </div>
  );
}
