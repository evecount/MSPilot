
'use client';
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AppSidebar } from "@/components/AppSidebar";
import { paradoxicalInquiry, type ParadoxicalInquiryOutput } from "@/ai/flows/paradoxical-inquiry";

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

export default function ParadoxicalInquiryPage() {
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
      const output: ParadoxicalInquiryOutput = await paradoxicalInquiry(values);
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
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Paradoxical Inquiry</h1>
        <p>
          This is not a simple Q&A. Provide a topic, and I will ask questions. Our dialogue—the history of our exchange—will shape a new, shared knowledge base together. Future answers are shaped by previous questions.
        </p>
        <div className="card" style={{ margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of knowledge: The wisest answer is often a better question. Knowledge is not a possession, but an emergent property of a shared, evolving dialogue.</p>
            <p><strong>Cognitive Architecture:</strong> Asking the right questions helps define the boundaries and relationships within a vector space. <code>topic -> [q1, q2...]</code></p>
        </div>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <div>
               <div className="card">
                  <h3>Inquiry Tool</h3>
                  <p>
                      Provide a topic to begin our dialogue. Your answers shape my next questions.
                  </p>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                          <h3>
                              {activeInquiry ? "Current Inquiry" : "Start a New Inquiry"}
                          </h3>
                          <button onClick={() => setIsHistoryOpen(!isHistoryOpen)}>View History</button>
                          {isHistoryOpen && (
                              <div style={{position: 'fixed', top: 0, right: 0, width: '300px', height: '100%', background: 'hsl(var(--card))', borderLeft: '2px solid hsl(var(--border))', padding: '1rem', overflowY: 'auto', zIndex: 10}}>
                                  <h3>Inquiry History</h3>
                                  <button onClick={() => setIsHistoryOpen(false)}>Close</button>
                                   {history.length > 0 ? (
                                      <div>
                                          <button onClick={clearHistory}>Clear History</button>
                                          {history.map((item) => (
                                          <div key={item.id} className="card" style={{margin: '0.5rem 0', cursor: 'pointer'}} onClick={() => loadFromHistory(item)}>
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
                            <form onSubmit={form.handleSubmit(onSubmit)} style={{border: 'none', boxShadow: 'none', padding: 0}}>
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
                              <div className="card" style={{marginBottom: '1rem'}}>
                                   <h4>Current Topic</h4>
                                   <p>{activeInquiry.topic}</p>
                                   <button onClick={startNewInquiry}>
                                      Start a New Inquiry
                                  </button>
                              </div>

                               <div className="card" style={{marginBottom: '1rem'}}>
                                  <h4>My Questions</h4>
                                  <ol>
                                      {activeInquiry.questions.map((q, i) => <li key={i}>{q}</li>)}
                                  </ol>
                              </div>
                              
                              <div className="card" style={{ height: '600px', display: 'flex', flexDirection: 'column'}}>
                                  <h4>Knowledge-Building Dialogue</h4>
                                  <div style={{flexGrow: 1, overflowY: 'auto', border: '2px solid hsl(var(--border))', borderRadius: 'var(--radius)', padding: '0.5rem', marginBottom: '1rem', background: 'hsl(var(--background))'}}>
                                      {activeInquiry.conversation.length === 0 && (
                                           <div>Answer my questions here to build our knowledge base.</div>
                                      )}
                                      {activeInquiry.conversation.map((message, index) => (
                                          <div
                                              key={index}
                                              style={{textAlign: message.role === "user" ? "right" : "left", marginBottom: '0.5rem'}}
                                          >
                                              <div style={{display: 'inline-block', border: '2px solid hsl(var(--border))', padding: '0.5rem', borderRadius: 'var(--radius)', backgroundColor: message.role === 'user' ? 'hsl(var(--primary))' : 'hsl(var(--card))', color: message.role === 'user' ? 'hsl(var(--primary-foreground))' : 'hsl(var(--card-foreground))'}}>
                                                  <p><strong>{message.role}:</strong> {message.content}</p>
                                              </div>
                                          </div>
                                      ))}
                                  </div>
                                  <form
                                      onSubmit={handleSendMessage}
                                      style={{display: 'flex', gap: '0.5rem', border: 'none', padding: 0, boxShadow: 'none' }}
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
              </div>
          </div>
          <div>
               <div className="card">
                  <h3>Mathematical Summation</h3>
                  <p>The core logic of structured inquiry.</p>
                  <div>
                    <h4>Topic Vectorization</h4>
                    <p>The user's topic is mapped to a vector (c) within the AI's high-dimensional knowledge space (Rⁿ).</p>
                    <code>topic -> c in Rⁿ</code>
                  </div>
                  <div>
                    <h4>Gap & Analogy Analysis</h4>
                    <p>The system compares the topic vector (c) to known vectors (v) to find both conceptual gaps (low similarity) and strong analogies (high similarity), understanding what is unknown and what is related.</p>
                    <code>cos(c, v)</code>
                  </div>
                    <div>
                    <h4>Initial Question Generation</h4>
                    <p>The AI generates questions (q) to either probe identified gaps directly or to transfer relevant questions from analogous concepts, turning both ambiguity and similarity into paths for inquiry.</p>
                    <code>Σ(c, Rⁿ, cos(θ)) -> [q₁, q₂, ...]</code>
                  </div>
                    <div>
                    <h4>Iterative Refinement</h4>
                    <p>Each answer from the user updates the context (n). The entire process repeats, generating a new, more refined set of questions (q^(n+1)) that builds upon the shared history.</p>
                    <code>Σ(c+n, Rⁿ, cos(θ)) -> qⁿ⁺¹</code>
                  </div>
              </div>
               <div className="card" style={{ marginTop: '1rem' }}>
                  <h3>Deeper Abstraction</h3>
                  <p>Relational Fingerprinting.</p>
                    <div>
                    <h4>Vectors of Similarities</h4>
                    <p>The set of all cosine similarity scores between our topic vector (c) and every other vector in the knowledge space (Rⁿ) forms a new, higher-order vector. This "relational fingerprint" doesn't just place the concept, it describes its unique relationship to everything else, much like a CNN feature map.</p>
                    <code>[cos(c,v₁), cos(c,v₂)...] -> V_relational</code>
                  </div>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
