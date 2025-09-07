
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Wand2, History, Trash2, MessageSquarePlus, Bot, User, Send, FileText } from "lucide-react";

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
import { emergentInquiry, type EmergentInquiryInput, type EmergentInquiryOutput } from "@/ai/flows/emergent-inquiry";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const formSchema = z.object({
  topic: z.string().min(10, {
    message: "Please enter at least 10 characters.",
  }),
});

type ConversationMessage = {
  role: 'user' | 'bot';
  content: string;
};

type HistoryItem = {
  id: string;
  topic: string;
  questions: string[];
  conversation: ConversationMessage[];
  timestamp: string;
};

export default function EmergentInquiryClient() {
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentConversation, setCurrentConversation] = useState<ConversationMessage[]>([]);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);

  useEffect(() => {
    const storedHistory = localStorage.getItem("emergentInquiryHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const saveToHistory = (topic: string, questions: string[], conversation: ConversationMessage[]) => {
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      topic,
      questions,
      conversation,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("emergentInquiryHistory", JSON.stringify(updatedHistory));
    setActiveHistoryId(newHistoryItem.id);
  };
  
  const updateHistoryConversation = (id: string, conversation: ConversationMessage[]) => {
    const updatedHistory = history.map(item => 
      item.id === id ? { ...item, conversation } : item
    );
    setHistory(updatedHistory);
    localStorage.setItem("emergentInquiryHistory", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    setQuestions([]);
    setCurrentConversation([]);
    setActiveHistoryId(null);
    form.reset();
    localStorage.removeItem("emergentInquiryHistory");
    toast({
      title: "History Cleared",
      description: "Your emergent inquiry history has been cleared.",
    });
  }
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setQuestions([]);
    setCurrentConversation([]);
    setActiveHistoryId(null);
    try {
      const output = await emergentInquiry(values);
      setQuestions(output.questions);
      saveToHistory(values.topic, output.questions, []);
    } catch (error) {
      console.error(error);
      toast({
        title: "An error occurred.",
        description: "Failed to generate questions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !activeHistoryId) return;

    const newConversation: ConversationMessage[] = [
      ...currentConversation,
      { role: 'user', content: message }
    ];
    
    setCurrentConversation(newConversation);
    updateHistoryConversation(activeHistoryId, newConversation);
    setMessage('');
  }

  const loadFromHistory = (item: HistoryItem) => {
    form.setValue('topic', item.topic);
    setQuestions(item.questions);
    setCurrentConversation(item.conversation);
    setActiveHistoryId(item.id);
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1 space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><FileText className="h-5 w-5" />Topic</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                    control={form.control}
                    name="topic"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Topic or Text</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Provide a topic, concept, or block of text for me to analyze..."
                            className="min-h-[150px] resize-none"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating Questions...</>
                    ) : (
                        <><Wand2 className="mr-2 h-4 w-4" />Start Inquiry</>
                    )}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>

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
                  Review or continue past inquiries.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px] pr-4">
                  {history.map((item) => (
                    <div key={item.id} className={cn("p-2 mb-2 border rounded-md hover:bg-muted cursor-pointer", activeHistoryId === item.id && "bg-muted")} onClick={() => loadFromHistory(item)}>
                        <p className="font-medium text-sm truncate">{item.topic}</p>
                        <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                    </div>
                  ))}
                </ScrollArea>
              </CardContent>
            </Card>
          )}
      </div>
      <div className="md:col-span-2">
        {(questions.length > 0 || currentConversation.length > 0) && (
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">Knowledge-Building Dialogue</CardTitle>
                <CardDescription>Answer my questions to build the knowledge base.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col h-0">
                <ScrollArea className="flex-grow pr-4 -mr-4 h-0">
                  <div className="space-y-4">
                    {questions.length > 0 && (
                        <div className="flex items-start gap-3">
                            <Avatar className="h-8 w-8">
                                <AvatarFallback><Bot /></AvatarFallback>
                            </Avatar>
                            <div className="bg-muted rounded-lg p-3 space-y-2 flex-1">
                                <p className="font-semibold text-sm">Here are my questions to start:</p>
                                <ul className="list-decimal list-inside space-y-1 text-sm">
                                    {questions.map((q, i) => <li key={i}>{q}</li>)}
                                </ul>
                            </div>
                        </div>
                    )}
                    {currentConversation.map((message, index) => (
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
                            "rounded-lg px-3 py-2 max-w-[85%]",
                            message.role === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted"
                            )}
                        >
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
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
                <form
                    onSubmit={handleSendMessage}
                    className="mt-4 flex items-center gap-2 border-t pt-4"
                >
                    <Input 
                        placeholder="Answer my questions here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="flex-grow"
                        disabled={!activeHistoryId}
                    />
                    <Button type="submit" size="icon" disabled={!activeHistoryId}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
              </CardContent>
            </Card>
        )}
        {questions.length === 0 && currentConversation.length === 0 && (
            <div className="flex h-full items-center justify-center text-muted-foreground text-center p-8 border rounded-lg">
                <p>Your knowledge-building dialogue will appear here once you start an inquiry.</p>
            </div>
        )}
      </div>
    </div>
  );
}
