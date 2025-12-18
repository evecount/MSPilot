
'use client';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppSidebar } from "@/components/AppSidebar";
import { dimensionalAnalysis, type DimensionalAnalysisInput, type DimensionalAnalysisOutput } from '@/ai/flows/dimensional-analysis';

const formSchema = z.object({
  problemA: z.string().min(10, {
    message: 'Please enter at least 10 characters.',
  }),
  problemB: z.string().min(10, {
    message: 'Please enter at least 10 characters.',
  }),
});

type HistoryItem = {
  id: string;
  input: DimensionalAnalysisInput;
  output: DimensionalAnalysisOutput;
  timestamp: string;
};

export default function DimensionalAnalysisPage() {
  const [result, setResult] = useState<DimensionalAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem("dimensionalAnalysisHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const saveToHistory = (input: DimensionalAnalysisInput, output: DimensionalAnalysisOutput) => {
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      input,
      output,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("dimensionalAnalysisHistory", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("dimensionalAnalysisHistory");
    alert("History Cleared");
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      problemA: '',
      problemB: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await dimensionalAnalysis(values);
      setResult(output);
      saveToHistory(values, output);
    } catch (error) {
      console.error(error);
      alert('An error occurred. Failed to get analysis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Dimensional Analysis</h1>
        <p>
          How is making a burger faster the same as improving car manufacturing efficiency? Both are assembly line optimizations. This tool reveals the hidden algorithmic unity between two seemingly unrelated problems.
        </p>
        <div className="card" style={{ margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of space: Any concept can be mapped to a point in a high-dimensional space. The distance and direction between these points define their relationship.</p>
            <p><strong>Cognitive Architecture:</strong> The "entanglement" between two concepts is the magnitude of the difference between their vectors. <code>|| v - u ||</code></p>
        </div>
        <div className="card">
          <form onSubmit={form.handleSubmit(onSubmit)} style={{border: 'none', padding: 0, boxShadow: 'none'}}>
              <h3>Entanglement Measurement</h3>
              <p>Enter two seemingly different problems to reveal their shared algorithmic core.</p>
              <div className="brutalist-grid brutalist-grid-2-col" style={{margin: '1rem 0' }}>
                  <div>
                      <label htmlFor="problemA">Problem A</label>
                      <textarea
                          id="problemA"
                          placeholder="e.g., 'Making a burger faster'"
                          {...form.register("problemA")}
                      />
                      {form.formState.errors.problemA && <p style={{color: 'red'}}>{form.formState.errors.problemA.message}</p>}
                  </div>
                  <div>
                      <label htmlFor="problemB">Problem B</label>
                      <textarea
                          id="problemB"
                          placeholder="e.g., 'Improving car manufacturing efficiency'"
                          {...form.register("problemB")}
                      />
                      {form.formState.errors.problemB && <p style={{color: 'red'}}>{form.formState.errors.problemB.message}</p>}
                  </div>
              </div>
              <button type="submit" disabled={isLoading} style={{width: '100%'}}>
                {isLoading ? "Analyzing..." : "Measure Entanglement"}
              </button>
          </form>
        
          {result && (
            <div style={{marginTop: '2rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem'}}>
              <h3>Analysis Result</h3>
              <p>The underlying algorithmic connection between the two problems.</p>
              
              <div>
                  <p>Entanglement Score: <strong>{result.entanglementScore.toFixed(4)}</strong></p>
                  <progress value={result.entanglementScore * 100} max="100" style={{width: '100%'}} />
                  <div style={{display: 'flex', justifyContent: 'space-between'}}>
                      <span>Unrelated</span>
                      <span>Identical</span>
                  </div>
              </div>

              <div style={{marginTop: '1rem'}}>
                  <h4>Explanation of Entanglement</h4>
                  <p>{result.analysis}</p>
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
                    <summary>"{item.input.problemA}" vs "{item.input.problemB}" ({item.timestamp})</summary>
                    <div style={{paddingLeft: '1rem'}}>
                      <h4>Entanglement Score</h4>
                      <p>{item.output.entanglementScore.toFixed(4)}</p>
                      <h4>Analysis</h4>
                      <p>{item.output.analysis}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
