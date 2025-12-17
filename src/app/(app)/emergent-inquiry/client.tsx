"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { emergentInquiry, type EmergentInquiryOutput } from "@/ai/flows/emergent-inquiry";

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
    alert("History Cleared");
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
      alert("An error occurred. Failed to generate questions. Please try again.");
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
    <>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
            <h3>
                {activeInquiry ? "Current Inquiry" : "Start a New Inquiry"}
            </h3>
            <button onClick={() => setIsHistoryOpen(!isHistoryOpen)}>View History</button>
            {isHistoryOpen && (
                <div style={{position: 'fixed', top: 0, right: 0, width: '300px', height: '100%', background: 'white', borderLeft: '1px solid #ccc', padding: '1rem', overflowY: 'auto'}}>
                    <h3>Inquiry History</h3>
                    <button onClick={() => setIsHistoryOpen(false)}>Close</button>
                     {history.length > 0 ? (
                        <div>
                            <button onClick={clearHistory}>Clear History</button>
                            {history.map((item) => (
                            <div key={item.id} style={{border: '1px solid #ddd', padding: '0.5rem', margin: '0.5rem 0', cursor: 'pointer'}} onClick={() => loadFromHistory(item)}>
                                <p><strong>{item.topic}</strong></p>
                                <p>{item.timestamp}</p>
                            </div>
                            ))}
                        </div>
                    ) : (
                        <p>No history yet.</p>
                    )}
                </div>
            )}
        </div>
        {!activeInquiry ? (
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <textarea
                    placeholder="For example: 'The history of artificial intelligence...'"
                    style={{minHeight: '150px', width: '100%', margin: '1rem 0'}}
                    {...form.register("topic")}
                />
                {form.formState.errors.topic && <p style={{color: 'red'}}>{form.formState.errors.topic.message}</p>}
                <button type="submit" disabled={isLoading} style={{width: '100%'}}>
                  {isLoading ? "Generating Questions..." : "Start Inquiry"}
                </button>
              </form>
        ) : (
            <div>
                <div style={{border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem'}}>
                     <h4>Current Topic</h4>
                     <p>{activeInquiry.topic}</p>
                     <button onClick={startNewInquiry}>
                        Start a New Inquiry
                    </button>
                </div>

                 <div style={{border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem'}}>
                    <h4>My Questions</h4>
                    <ol>
                        {activeInquiry.questions.map((q, i) => <li key={i}>{q}</li>)}
                    </ol>
                </div>
                
                <div style={{border: '1px solid #ccc', padding: '1rem', height: '600px', display: 'flex', flexDirection: 'column'}}>
                    <h4>Knowledge-Building Dialogue</h4>
                    <div style={{flexGrow: 1, overflowY: 'auto', border: '1px solid #eee', padding: '0.5rem', marginBottom: '1rem'}}>
                        {activeInquiry.conversation.length === 0 && (
                             <div>Answer my questions here to build our knowledge base.</div>
                        )}
                        {activeInquiry.conversation.map((message, index) => (
                            <div
                                key={index}
                                style={{textAlign: message.role === "user" ? "right" : "left", marginBottom: '0.5rem'}}
                            >
                                <div style={{display: 'inline-block', border: '1px solid #ddd', padding: '0.5rem', borderRadius: '5px', backgroundColor: message.role === 'user' ? '#dcf8c6' : '#fff'}}>
                                    <p><strong>{message.role}:</strong> {message.content}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <form
                        onSubmit={handleSendMessage}
                        style={{display: 'flex', gap: '0.5rem' }}
                    >
                        <input 
                            placeholder="Answer my questions here..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            style={{flexGrow: 1}}
                            disabled={!activeInquiry}
                        />
                        <button type="submit" disabled={!activeInquiry}>
                            Send
                        </button>
                    </form>
                </div>
            </div>
        )}
    </>
  );
}
