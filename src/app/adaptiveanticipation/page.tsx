
'use client';
import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AppSidebar } from "@/components/AppSidebar";
import { adaptiveAnticipation, type AdaptiveAnticipationInput, type AdaptiveAnticipationOutput } from "@/ai/flows/adaptive-anticipation";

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

const quickStartScenarios = [
  {
    title: "Travel Planning",
    messages: [
      { role: "user", content: "I need to book a flight to Paris for next month." },
      { role: "user", content: "I'm looking for a hotel near the Eiffel Tower." },
      { role: "user", content: "What are some must-see museums?" },
    ] as Message[]
  },
  {
    title: "Project Management",
    messages: [
      { role: "user", content: "Let's create a new task for the Q3 report." },
      { role: "user", content: "Assign it to the finance team and set the deadline for Friday." },
      { role: "user", content: "Also, schedule a review meeting for next week." },
    ] as Message[]
  },
  {
    title: "Brainstorming Session",
    messages: [
      { role: "user", content: "We need a new slogan for our 'Eco-friendly' product line." },
      { role: "user", content: "Maybe something about nature and sustainability." },
      { role: "user", content: "I like the word 'harmony'. Can we work with that?" },
    ] as Message[]
  }
];

export default function AdaptiveAnticipationPage() {
  const [result, setResult] = useState<AdaptiveAnticipationOutput | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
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
    alert("History Cleared");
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
    alert("Feedback Submitted");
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
      alert("Please send a few messages before anticipating.");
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
      alert("An error occurred. Failed to get anticipation. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Adaptive Anticipation</h1>
        <p>
          Engage in a conversation and let the AI foresee your requirements based on your interaction history.
        </p>
        <div className="card" style={{margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of assistance: The most effective help is not just responsive, but predictive. It answers the question you haven’t yet asked.</p>
            <p><strong>Cognitive Architecture:</strong> We can predict future intent by analyzing the trajectory of vectors over time. <code>ƒ(Vn) -> Vn+1</code></p>
        </div>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <div>
            <div className="card" style={{ marginBottom: '1rem' }}>
              <h3>Quick Start</h3>
              <p>Don't know where to start? Try one of these scenarios.</p>
                {messages.length > 0 && (
                  <button onClick={clearConversation}>
                      Start Over
                  </button>
              )}
              <div>
                {quickStartScenarios.map((scenario) => (
                    <button key={scenario.title} onClick={() => setMessages(scenario.messages)}>
                      {scenario.title}
                    </button>
                ))}
              </div>
            </div>
            <div className="card">
              <h3>Conversation</h3>
              <p>Your dialogue shapes the AI's understanding.</p>
              <div style={{border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)', padding: '0.5rem', height: '400px', overflowY: 'auto', background: 'hsl(var(--background))'}}>
                {messages.length === 0 && (
                    <div>Start the conversation by typing a message below, or use a Quick Start scenario.</div>
                )}
                {messages.map((message, index) => (
                  <div
                    key={index}
                    style={{ textAlign: message.role === "user" ? "right" : "left", marginBottom: '0.5rem' }}
                  >
                    <div
                      style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                        backgroundColor: message.role === 'user' ? 'hsl(var(--primary))' : 'hsl(var(--card))',
                        color: message.role === 'user' ? 'hsl(var(--primary-foreground))' : 'hsl(var(--card-foreground))',
                      }}
                    >
                      <p><strong>{message.role}:</strong> {message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form
                onSubmit={form.handleSubmit(onMessageSubmit)}
                style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', border: 'none', padding: 0, boxShadow: 'none' }}
              >
                <input type="text" {...form.register('message')} placeholder="Type your message..." style={{flexGrow: 1}}/>
                <button type="submit">Send</button>
              </form>
            </div>
            
            <button onClick={onAnticipate} disabled={isLoading || messages.length === 0} style={{width: '100%', marginTop: '1rem'}}>
              {isLoading ? 'Anticipating...' : 'Anticipate Needs'}
            </button>

            {result && (
              <div className="card" style={{marginTop: '1rem'}}>
                <h3>Anticipation Result</h3>
                <div>
                  <h4>Suggestions</h4>
                  <p>{result.suggestions}</p>
                </div>
                <div>
                  <h4>Support Message</h4>
                  <p>{result.supportMessage}</p>
                </div>
              </div>
            )}

            {history.length > 0 && (
              <div className="card" style={{marginTop: '1rem'}}>
                <h3>History</h3>
                <button onClick={clearHistory}>Clear History</button>
                <div>
                  {history.map((item) => (
                    <details key={item.id} style={{borderBottom: '1px solid hsl(var(--border))', padding: '0.5rem 0'}}>
                      <summary>Anticipation from {item.timestamp}</summary>
                      <div style={{paddingLeft: '1rem'}}>
                          <h4>Interaction History</h4>
                          <pre style={{whiteSpace: 'pre-wrap'}}>{item.input.interactionHistory}</pre>
                          <h4>Suggestions</h4>
                          <pre style={{whiteSpace: 'pre-wrap'}}>{item.output.suggestions}</pre>
                          <h4>Support Message</h4>
                          <p>{item.output.supportMessage}</p>
                          {item.feedback?.text && (
                            <div>
                              <h4>Your Feedback</h4>
                              <p>{item.feedback.text}</p>
                            </div>
                          )}
                          <div>
                              <p>Rate this response:</p>
                            {feedbackEmojis.map(emoji => (
                                <button 
                                    key={emoji}
                                    onClick={() => handleFeedback(item.id, emoji, item.feedback?.text || "")}
                                >
                                    {emoji}
                                </button>
                            ))}
                            <textarea 
                                placeholder="Provide additional details..."
                                defaultValue={item.feedback?.text}
                                onChange={(e) => setFeedbackText(e.target.value)}
                            />
                            <button onClick={() => handleFeedback(item.id, item.feedback?.emoji || null, feedbackText)}>
                                Submit Feedback
                            </button>
                          </div>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div>
               <div className="card">
                  <h3>Mathematical Summation</h3>
                  <p>The core logic of intent projection.</p>
                  <div>
                    <h4>Interaction Vectorization</h4>
                    <p>Each user interaction (message, action) is converted into a vector (V₁, V₂, V₃...), creating a time-series sequence representing their journey through the semantic space.</p>
                    <code>Interactions -> [V₁, V₂, V₃...]</code>
                  </div>
                  <div>
                    <h4>Intent Projection (Regression)</h4>
                    <p>The tool applies a regression function (f) to the sequence of vectors to predict the most probable next vector (Vₙ₊₁), effectively anticipating the user's next logical need or question.</p>
                    <code>ƒ(V₁, V₂...Vₙ) -> Vₙ₊₁</code>
                  </div>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
