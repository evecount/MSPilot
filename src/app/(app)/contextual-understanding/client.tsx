
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Wand2, History, Trash2, MessageSquarePlus, GitCompare, Binary } from "lucide-react";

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
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { contextualUnderstanding, type ContextualUnderstandingInput, type ContextualUnderstandingOutput } from "@/ai/flows/contextual-understanding";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const formSchema = z.object({
  userInput: z.string().min(10, {
    message: "Please enter at least 10 characters.",
  }),
});

type HistoryItem = {
  id: string;
  input: ContextualUnderstandingInput;
  output: ContextualUnderstandingOutput;
  timestamp: string;
  feedback?: {
    emoji: string | null;
    text: string;
  };
}

const feedbackEmojis = ["👍", "👎", "🤯", "🤔", "😂"];

export default function ContextualUnderstandingClient() {
  const [result, setResult] = useState<ContextualUnderstandingOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [feedbackText, setFeedbackText] = useState("");

  useEffect(() => {
    const storedHistory = localStorage.getItem("contextualUnderstandingHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const saveToHistory = (input: ContextualUnderstandingInput, output: ContextualUnderstandingOutput) => {
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      input,
      output,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("contextualUnderstandingHistory", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("contextualUnderstandingHistory");
    toast({
      title: "History Cleared",
      description: "Your contextual understanding history has been cleared.",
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
    localStorage.setItem("contextualUnderstandingHistory", JSON.stringify(updatedHistory));
    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback!",
    });
    setFeedbackText("");
  };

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
      saveToHistory(values, output);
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
    <div className="grid md:grid-cols-2 gap-6">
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
          <div className="grid gap-4 md:grid-cols-1 animate-fade-in">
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
              <CardFooter className="flex-col items-start gap-2">
                <p className="text-xs text-muted-foreground">Continue your exploration:</p>
                  <Button asChild variant="outline" size="sm">
                      <Link href={`/paradoxical-inquiry?concept=${encodeURIComponent(result.semanticMeaning)}`}>
                          <Binary className="mr-2 h-4 w-4" />
                          Explore the Paradox
                      </Link>
                  </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
      <div>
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
                  Review your past analyses and provide feedback.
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
                                <p className="font-medium truncate">Analysis for: "{item.input.userInput}"</p>
                                <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-sm">Emotional Tone</h4>
                            <p className="text-sm text-muted-foreground">{item.output.emotionalTone}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm">Intellectual Nuances</h4>
                            <p className="text-sm text-muted-foreground">{item.output.intellectualNuances}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm">Semantic Meaning</h4>
                            <p className="text-sm text-muted-foreground">{item.output.semanticMeaning}</p>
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
    </div>
  );
}
