"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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

export default function AdaptiveAnticipationClient({ onQuickStart }: { onQuickStart: (messages: Message[]) => void }) {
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
    alert("Conversation Cleared");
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

  useEffect(() => {
    onQuickStart(messages);
  }, [messages, onQuickStart]);

  return (
    <div>
        <div style={{border: '2px solid #ccc', padding: '1rem'}}>
          <h3>Conversation</h3>
          <p>Your dialogue shapes the AI's understanding.</p>
           {messages.length > 0 && (
              <button onClick={clearConversation}>
                  Clear
              </button>
          )}
          <div style={{border: '2px solid #ccc', padding: '0.5rem', height: '400px', overflowY: 'auto'}}>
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
                    padding: '0.5rem',
                    border: '2px solid #ddd',
                    borderRadius: '5px',
                    backgroundColor: message.role === 'user' ? '#dcf8c6' : '#fff'
                  }}
                >
                  <p><strong>{message.role}:</strong> {message.content}</p>
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={form.handleSubmit(onMessageSubmit)}
            style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}
          >
            <input type="text" {...form.register('message')} placeholder="Type your message..." style={{flexGrow: 1}}/>
            <button type="submit">Send</button>
          </form>
        </div>
        
        <button onClick={onAnticipate} disabled={isLoading || messages.length === 0} style={{width: '100%', marginTop: '1rem'}}>
          {isLoading ? 'Anticipating...' : 'Anticipate Needs'}
        </button>

        {result && (
          <div style={{border: '2px solid #ccc', padding: '1rem', marginTop: '1rem'}}>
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
          <div style={{border: '2px solid #ccc', padding: '1rem', marginTop: '1rem'}}>
            <h3>History</h3>
            <button onClick={clearHistory}>Clear History</button>
            <div>
              {history.map((item) => (
                <details key={item.id} style={{borderBottom: '2px solid #eee', padding: '0.5rem 0'}}>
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
  );
}
