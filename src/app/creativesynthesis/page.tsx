
'use client';
import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AppSidebar } from "@/components/AppSidebar";
import { creativeSynthesis, type CreativeSynthesisInput, type CreativeSynthesisOutput } from "@/ai/flows/creative-synthesis";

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

export default function CreativeSynthesisPage() {
  const [result, setResult] = useState<CreativeSynthesisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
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
    localStorage.setItem("creativeSynthesisHistory", JSON.stringify(updatedHistory));
    alert("Feedback Submitted");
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
      alert("An error occurred. Failed to get synthesis. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Creative Synthesis</h1>
        <p>
          Combine distinct concepts to generate novel ideas, artwork, or stories. Witness the emergence of creativity.
        </p>
        <div className="card" style={{ margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of novelty: True creation is not making something from nothing, but seeing the hidden connection between existing things.</p>
            <p><strong>Cognitive Architecture:</strong> New ideas are formed by blending the vectors of existing concepts. <code>blend(c1, c2)</code></p>
        </div>
        <div className="brutalist-grid brutalist-grid-2-col">
          <div className="card">
            <form onSubmit={form.handleSubmit(onSubmit)} style={{border: 'none', padding: 0, boxShadow: 'none'}}>
              <h3>Synthesis Tool</h3>
              <p>Enter two or more concepts to generate a novel creation.</p>
              
              <div style={{margin: '1rem 0'}}>
                  <label>Concepts to Synthesize</label>
                  {fields.map((field, index) => (
                      <div key={field.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <input 
                              placeholder={`Concept ${index + 1}...`} 
                              {...form.register(`concepts.${index}.value`)}
                              style={{flexGrow: 1}}
                          />
                          {fields.length > 2 && (
                              <button type="button" onClick={() => remove(index)}>X</button>
                          )}
                      </div>
                  ))}
                  <button type="button" onClick={() => append({ value: "" })}>
                      + Add Concept
                  </button>
                  {form.formState.errors.concepts && <p style={{color: 'red'}}>{form.formState.errors.concepts.message}</p>}
              </div>

              <div style={{margin: '1rem 0'}}>
                  <label>Synthesis Type</label>
                  <div style={{display: 'flex', gap: '1rem'}}>
                      <label>
                          <input type="radio" {...form.register("synthesisType")} value="idea" /> Idea
                      </label>
                      <label>
                          <input type="radio" {...form.register("synthesisType")} value="artwork" /> Artwork
                      </label>
                      <label>
                          <input type="radio" {...form.register("synthesisType")} value="story" /> Story
                      </label>
                  </div>
              </div>

              <button type="submit" disabled={isLoading} style={{width: '100%'}}>
                {isLoading ? "Synthesizing..." : "Synthesize"}
              </button>
            </form>

            {result && (
              <div style={{marginTop: '2rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem'}}>
                  <h3>{result.title}</h3>
                  <p>A synthesis of the provided concepts.</p>
                  <div>
                      <h4>Creative Synthesis</h4>
                      <pre style={{whiteSpace: 'pre-wrap'}}>{result.synthesis}</pre>
                  </div>
                  <div>
                      <h4>Explanation</h4>
                      <pre style={{whiteSpace: 'pre-wrap'}}>{result.explanation}</pre>
                  </div>
              </div>
            )}
            
            {history.length > 0 && (
                <div style={{marginTop: '2rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem'}}>
                  <h3>History</h3>
                  <button onClick={clearHistory}>Clear History</button>
                  <div style={{maxHeight: '400px', overflowY: 'auto'}}>
                    {history.map((item) => (
                      <details key={item.id} style={{borderBottom: '1px solid hsl(var(--border))', padding: '0.5rem 0'}}>
                        <summary>{item.output.title} ({item.timestamp})</summary>
                         <div style={{paddingLeft: '1rem'}}>
                              <h4>Concepts</h4>
                              <p>{item.input.concepts.join(', ')}</p>
                              <h4>Creative Synthesis ({item.input.synthesisType})</h4>
                              <pre style={{whiteSpace: 'pre-wrap'}}>{item.output.synthesis}</pre>
                              <h4>Explanation</h4>
                              <pre style={{whiteSpace: 'pre-wrap'}}>{item.output.explanation}</pre>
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
          <div className="card">
              <h3>Mathematical Summation</h3>
              <p>The core logic of novelty generation.</p>
              <div>
                <h4>Concept Definition</h4>
                <p>Each input concept is defined as a vector (c₁, c₂, c₃...) in a high-dimensional space.</p>
                <code>Concept A -> c₁, Concept B -> c₂</code>
              </div>
                <div>
                <h4>Novelty Generation (Vector Blending)</h4>
                <p>A new concept vector (cₙ) is generated by performing a weighted average or other blending operation on the input vectors. This new vector represents a point in the semantic space that is a creative synthesis of the inputs.</p>
                <code>blend(c₁, c₂) -> cₙ</code>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
