
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Send, Sparkles, User, Bot, History, Trash2, MessageSquarePlus, Plane, FolderKanban, Lightbulb, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { adaptiveAnticipation, type AdaptiveAnticipationInput, type AdaptiveAnticipationOutput } from "@/ai/flows/adaptive-anticipation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  message: z.string().min(1, { message: "Message cannot be empty." }),
});

type Message = {
  role: "user" | "bot";
  content: string;
};

type HistoryItem = {
  id: string;
  input: AdaptiveAnticipationInput;
  output: AdaptiveAnticipationOutput;
  timestamp: string;
  feedback?: {
    emoji: string | null;
    text: string;
  };
}

const feedbackEmojis = ["👍", "👎", "🤯", "🤔", "😂"];

export default function AdaptiveAnticipationClient({ onQuickStart }: { onQuickStart: (messages: Message[]) => void }) {
  const [result, setResult] = useState<AdaptiveAnticipationOutput | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [feedbackText, setFeedbackText] = useState("");

  useEffect(() => {
    const storedHistory = localStorage.getItem("adaptiveAnticipationHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const clearConversation = () => {
    setMessages([]);
    setResult(null);
    toast({
        title: "Conversation Cleared",
        description: "The chat has been cleared.",
    });
  };

  const saveToHistory = (input: AdaptiveAnticipationInput, output: AdaptiveAnticipationOutput) => {
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      input,
      output,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("adaptiveAnticipationHistory", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("adaptiveAnticipationHistory");
    toast({
      title: "History Cleared",
      description: "Your adaptive anticipation history has been cleared.",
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
    localStorage.setItem("adaptiveAnticipationHistory", JSON.stringify(updatedHistory));
    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback!",
    });
    setFeedbackText("");
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { message: "" },
  });

  function onMessageSubmit(values: z.infer<typeof formSchema>) {
    setMessages((prev) => [...prev, { role: "user", content: values.message }]);
    form.reset();
  }

  async function onAnticipate() {
    if (messages.length === 0) {
      toast({
        title: "Conversation is empty",
        description: "Please send a few messages before anticipating.",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    const interactionHistory = messages
      .map((m) => `${m.role}: ${m.content}`)
      .join("\n");
    
    const input = { interactionHistory };

    try {
      const output = await adaptiveAnticipation(input);
      setResult(output);
      saveToHistory(input, output);
    } catch (error) {
      console.error(error);
      toast({
        title: "An error occurred.",
        description: "Failed to get anticipation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    onQuickStart(messages);
  }, [messages, onQuickStart]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
             <div className="flex justify-between items-center">
                <div>
                    <CardTitle className="font-headline">Conversation</CardTitle>
                    <CardDescription>
                    Your dialogue shapes the AI's understanding.
                    </CardDescription>
                </div>
                 {messages.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearConversation}>
                        <X className="mr-2 h-4 w-4" />
                        Clear
                    </Button>
                )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg p-4 h-[400px] flex flex-col">
              <ScrollArea className="flex-grow h-0 pr-4">
                <div className="space-y-4">
                  {messages.length === 0 && (
                     <div className="flex h-full items-center justify-center text-muted-foreground text-center p-8">
                        Start the conversation by typing a message below, or use a Quick Start scenario.
                    </div>
                  )}
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={cn(
                        "flex items-start gap-3",
                        message.role === "user" ? "justify-end" : ""
                      )}
                    >
                      {message.role === "bot" && (
                        <Avatar className="h-8 w-8">
                           <AvatarFallback><Bot /></AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          "rounded-lg px-3 py-2 max-w-[75%]",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        )}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                       {message.role === "user" && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback><User /></AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onMessageSubmit)}
                  className="mt-4 flex items-center gap-2"
                >
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="flex-grow">
                        <FormControl>
                          <Input placeholder="Type your message..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </Form>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1 space-y-4">
        <Button onClick={onAnticipate} disabled={isLoading || messages.length === 0} className="w-full">
          {isLoading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Anticipating...</>
          ) : (
            <><Sparkles className="mr-2 h-4 w-4" />Anticipate Needs</>
          )}
        </Button>

        {result && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="font-headline">Anticipation Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Suggestions</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">{result.suggestions}</p>
              </div>
              <div>
                <h3 className="font-semibold">Support Message</h3>
                <p className="text-muted-foreground">{result.supportMessage}</p>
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
                Review your past anticipations and provide feedback.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[200px] pr-4">
                <Accordion type="single" collapsible>
                  {history.map((item) => (
                    <AccordionItem value={item.id} key={item.id}>
                      <AccordionTrigger>
                        <div className="text-sm text-left flex items-center gap-2">
                           {item.feedback?.emoji && <span className="text-lg">{item.feedback.emoji}</span>}
                          <p className="font-medium">Anticipation from {item.timestamp}</p>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4">
                         <div>
                          <h4 className="font-semibold text-sm">Interaction History</h4>
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{item.input.interactionHistory}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">Suggestions</h4>
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{item.output.suggestions}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">Support Message</h4>
                          <p className="text-sm text-muted-foreground">{item.output.supportMessage}</p>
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
