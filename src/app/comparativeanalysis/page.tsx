
'use client';
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AppSidebar } from "@/components/AppSidebar";
import { comparativeAnalysis, type ComparativeAnalysisInput, type ComparativeAnalysisOutput } from "@/ai/flows/comparative-analysis";

const formSchema = z.object({
  conceptA: z.string().min(3, { message: "Please enter a concept." }),
  conceptB: z.string().min(3, { message: "Please enter a concept." }),
});

type HistoryItem = {
  id: string;
  input: ComparativeAnalysisInput;
  output: ComparativeAnalysisOutput;
  timestamp: string;
};

export default function ComparativeAnalysisPage() {
  const [result, setResult] = useState<ComparativeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem("comparativeAnalysisHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const saveToHistory = (input: ComparativeAnalysisInput, output: ComparativeAnalysisOutput) => {
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      input,
      output,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("comparativeAnalysisHistory", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("comparativeAnalysisHistory");
    alert("History Cleared");
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      conceptA: "",
      conceptB: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await comparativeAnalysis(values);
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
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Comparative Analysis</h1>
        <p>
         Measure the semantic "distance" between two concepts to reveal their hidden relationships.
        </p>
         <div className="card" style={{ margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of opposition: Two opposing ideas are not a conflict to be won, but a tension to be held and transcended.</p>
            <p><strong>Cognitive Architecture:</strong> The relationship between two concepts can be understood as the angle between their vectors, measured with cosine similarity. <code>cos(u, v)</code></p>
        </div>
        <div className="brutalist-grid brutalist-grid-2-col">
          <div className="card">
              <form onSubmit={form.handleSubmit(onSubmit)} style={{border: 'none', padding: 0, boxShadow: 'none'}}>
                  <h3>Comparison Tool</h3>
                  <p>Enter two concepts to measure their semantic relationship.</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '1rem 0' }}>
                    <div>
                      <label htmlFor="conceptA">Concept A</label>
                      <textarea
                          id="conceptA"
                          placeholder="e.g., 'Ship a tomato from Peru to France'"
                          style={{width: '100%', minHeight: '100px'}}
                          {...form.register("conceptA")}
                      />
                      {form.formState.errors.conceptA && <p style={{color: 'red'}}>{form.formState.errors.conceptA.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="conceptB">Concept B</label>
                      <textarea
                          id="conceptB"
                          placeholder="e.g., 'Bring a book from Manhattan to the Bronx'"
                          style={{width: '100%', minHeight: '100px'}}
                          {...form.register("conceptB")}
                      />
                       {form.formState.errors.conceptB && <p style={{color: 'red'}}>{form.formState.errors.conceptB.message}</p>}
                    </div>
                  </div>
                  <button type="submit" disabled={isLoading} style={{width: '100%'}}>
                    {isLoading ? "Analyzing..." : "Compare Concepts"}
                  </button>
              </form>
            
              {result && (
                <div style={{marginTop: '2rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem'}}>
                  <h3>Analysis Result</h3>
                  
                  <div>
                    <p>Cosine Similarity: <strong>{result.cosineSimilarity.toFixed(4)}</strong></p>
                    <progress value={(result.cosineSimilarity + 1) / 2 * 100} max="100" style={{width: '100%'}} />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '1rem 0' }}>
                    <div className="card" style={{padding: '0.5rem'}}>
                      <h4>Geometric Interpretation</h4>
                      <p>{result.interpretation}</p>
                    </div>
                    <div className="card" style={{padding: '0.5rem'}}>
                      <h4>Coherence Outcome</h4>
                      <p>{result.coherenceOutcome}</p>
                    </div>
                  </div>

                  <div>
                    <h4>Explanation</h4>
                    <p>{result.explanation}</p>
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
                        <summary>"{item.input.conceptA}" vs "{item.input.conceptB}" ({item.timestamp})</summary>
                        <div style={{paddingLeft: '1rem'}}>
                           <div>
                              <p>Cosine Similarity: <strong>{item.output.cosineSimilarity.toFixed(4)}</strong></p>
                              <h4>Interpretation</h4>
                              <p>{item.output.interpretation}</p>
                               <h4>Coherence Outcome</h4>
                              <p>{item.output.coherenceOutcome}</p>
                              <h4>Explanation</h4>
                              <p>{item.output.explanation}</p>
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
              <p>The core logic of relational measurement.</p>
              <div>
                  <h4>Concept Definition</h4>
                  <p>Each concept is first defined as a vector (u and v) in a high-dimensional space using Dimensional Analysis.</p>
                  <code>Concept A -> u, Concept B -> v</code>
              </div>
               <div>
                  <h4>Relational Measurement</h4>
                  <p>The cosine similarity is calculated to measure the angle between the two vectors. A score of 1 means they are identical, 0 means they are unrelated (orthogonal), and -1 means they are opposites.</p>
                  <code>cos(u, v) = (u ⋅ v) / (||u|| ⋅ ||v||)</code>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
