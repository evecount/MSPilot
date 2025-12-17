"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { contextualUnderstanding, type ContextualUnderstandingInput, type ContextualUnderstandingOutput } from "@/ai/flows/contextual-understanding";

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
    localStorage.setItem("contextualUnderstandingHistory", JSON.stringify(updatedHistory));
    alert("Feedback Submitted");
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
      alert("An error occurred. Failed to get analysis. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <h3>Analysis Tool</h3>
            <p>Enter text to explore its hidden layers.</p>
            <textarea
                placeholder="Enter any text, phrase, or feeling you'd like to explore..."
                style={{minHeight: '150px', width: '100%', margin: '1rem 0'}}
                {...form.register("userInput")}
            />
            {form.formState.errors.userInput && <p style={{color: 'red'}}>{form.formState.errors.userInput.message}</p>}
            <button type="submit" disabled={isLoading} style={{width: '100%'}}>
              {isLoading ? "Analyzing..." : "Analyze"}
            </button>
        </form>

        {result && (
          <div style={{marginTop: '2rem', borderTop: '2px solid #ccc', paddingTop: '1rem'}}>
            <h3>Analysis Result</h3>
            <div>
              <h4>Emotional Tone</h4>
              <p>{result.emotionalTone}</p>
            </div>
            <div>
              <h4>Intellectual Nuances</h4>
              <p>{result.intellectualNuances}</p>
            </div>
            <div>
              <h4>Semantic Meaning</h4>
              <p>{result.semanticMeaning}</p>
            </div>
          </div>
        )}

        {history.length > 0 && (
            <div style={{marginTop: '2rem', borderTop: '2px solid #ccc', paddingTop: '1rem'}}>
              <h3>History</h3>
              <button onClick={clearHistory}>Clear History</button>
              <div style={{maxHeight: '400px', overflowY: 'auto'}}>
                {history.map((item) => (
                  <details key={item.id} style={{borderBottom: '2px solid #eee', padding: '0.5rem 0'}}>
                    <summary>Analysis for: "{item.input.userInput}" at {item.timestamp}</summary>
                    <div style={{paddingLeft: '1rem'}}>
                        <h4>Emotional Tone</h4>
                        <p>{item.output.emotionalTone}</p>
                        <h4>Intellectual Nuances</h4>
                        <p>{item.output.intellectualNuances}</p>
                        <h4>Semantic Meaning</h4>
                        <p>{item.output.semanticMeaning}</p>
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
                            Submit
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
