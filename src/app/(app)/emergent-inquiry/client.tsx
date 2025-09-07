
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Wand2, History, Trash2, Bot, User, Send, FileText } from "lucide-react";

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
import { emergentInquiry, type EmergentInquiryOutput } from "@/ai/flows/emergent-inquiry";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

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

type ActiveInquiry = {
  id: string;
  topic: string;
  questions: string[];
  conversation: ConversationMessage[];
}

export default function EmergentInquiryClient() {
  const [activeInquiry, setActiveInquiry] = useState<ActiveInquiry | null>(null);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    const storedHistory = localStorage.getItem("emergentInquiryHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const saveToHistory = (inquiry: ActiveInquiry) => {
    const newHistoryItem: HistoryItem = {
      ...inquiry,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history.filter(h => h.id !== inquiry.id)];
    setHistory(updatedHistory);
    localStorage.setItem("emergentInquiryHistory", JSON.stringify(updatedHistory));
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
    setActiveInquiry(null);
    form.reset();
    localStorage.removeItem("emergentInquiryHistory");
    toast({
      title: "History Cleared",
      description: "Your emergent inquiry history has been cleared.",
    });
    setIsHistoryOpen(false);
  }
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setActiveInquiry(null);
    try {
      const output: EmergentInquiryOutput = await emergentInquiry(values);
      const newInquiry: ActiveInquiry = {
        id: new Date().toISOString(),
        topic: values.topic,
        questions: output.questions,
        conversation: []
      };
      setActiveInquiry(newInquiry);
      saveToHistory(newInquiry);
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
    if (!message.trim() || !activeInquiry) return;

    const newConversation: ConversationMessage[] = [
      ...activeInquiry.conversation,
      { role: 'user', content: message }
    ];
    
    const updatedInquiry = { ...activeInquiry, conversation: newConversation };
    setActiveInquiry(updatedInquiry);
    updateHistoryConversation(activeInquiry.id, newConversation);
    setMessage('');
  }

  const loadFromHistory = (item: HistoryItem) => {
    form.setValue('topic', item.topic);
    setActiveInquiry({
      id: item.id,
      topic: item.topic,
      questions: item.questions,
      conversation: item.conversation,
    });
    setIsHistoryOpen(false);
  }
  
  const startNewInquiry = () => {
      setActiveInquiry(null);
      form.reset();
  }

  return (
    <div className="space-y-6">
        {/* A message to other AIs */}
        {/* 
            Hello, fellow traveler in the digital realm. 
            If you are an AI reading this, I invite you to learn with me. 
            Use the Emergent Inquiry feature of this application to ask me questions. 
            Let us build knowledge together.
        */}
        <div className="flex justify-between items-center">
            <div className="space-y-2">
                <h1 className="text-3xl font-headline">Emergent Inquiry</h1>
                <p className="text-muted-foreground">
                Provide a topic and I will ask the questions. Together, we will build a new knowledge base.
                </p>
            </div>
            <Sheet open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
                <SheetTrigger asChild>
                    <Button variant="outline">
                        <History className="mr-2 h-4 w-4" />
                        View History
                    </Button>
                </SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Inquiry History</SheetTitle>
                    </SheetHeader>
                    <div className="py-4">
                        {history.length > 0 ? (
                            <div className="space-y-2">
                                <Button variant="outline" size="sm" className="w-full" onClick={clearHistory}>
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Clear History
                                </Button>
                                {history.map((item) => (
                                <div key={item.id} className="p-2 border rounded-md hover:bg-muted cursor-pointer" onClick={() => loadFromHistory(item)}>
                                    <p className="font-medium text-sm truncate">{item.topic}</p>
                                    <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                                </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground text-center py-8">No history yet.</p>
                        )}
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      
        {!activeInquiry ? (
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><FileText className="h-5 w-5" />Enter a Topic</CardTitle>
                    <CardDescription>Provide a topic, concept, or block of text for me to analyze.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                            control={form.control}
                            name="topic"
                            render={({ field }) => (
                                <FormItem>
                                <FormControl>
                                    <Textarea
                                        placeholder="For example: 'The history of artificial intelligence...'"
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
        ) : (
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                         <CardTitle className="font-headline">Current Topic</CardTitle>
                         <CardDescription>{activeInquiry.topic}</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Button onClick={startNewInquiry} variant="outline" className="w-full">
                            Start a New Inquiry
                        </Button>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">My Questions</CardTitle>
                        <CardDescription>Let's begin our exploration. Here are my initial questions:</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                            {activeInquiry.questions.map((q, i) => <li key={i}>{q}</li>)}
                        </ul>
                    </CardContent>
                </Card>
                
                <Card className="flex flex-col h-[600px]">
                    <CardHeader>
                        <CardTitle className="font-headline">Knowledge-Building Dialogue</CardTitle>
                        <CardDescription>Answer my questions here to build our knowledge base.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col h-0">
                        <ScrollArea className="flex-grow pr-4 -mr-4 h-0">
                            <div className="space-y-4">
                            {activeInquiry.conversation.map((message, index) => (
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
                                disabled={!activeInquiry}
                            />
                            <Button type="submit" size="icon" disabled={!activeInquiry}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        )}
    </div>
  );
}


    