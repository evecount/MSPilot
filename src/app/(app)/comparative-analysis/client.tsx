"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { comparativeAnalysis, type ComparativeAnalysisOutput } from "@/ai/flows/comparative-analysis";

const formSchema = z.object({
  conceptA: z.string().min(3, { message: "Please enter a concept." }),
  conceptB: z.string().min(3, { message: "Please enter a concept." }),
});

export default function ComparativeAnalysisClient() {
  const [result, setResult] = useState<ComparativeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
          <div style={{marginTop: '2rem', borderTop: '1px solid #ccc', paddingTop: '1rem'}}>
            <h3>Analysis Result</h3>
            
            <div>
              <p>Cosine Similarity: <strong>{result.cosineSimilarity.toFixed(4)}</strong></p>
              <progress value={(result.cosineSimilarity + 1) / 2 * 100} max="100" style={{width: '100%'}} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '1rem 0' }}>
              <div style={{border: '1px solid #ccc', padding: '0.5rem'}}>
                <h4>Geometric Interpretation</h4>
                <p>{result.interpretation}</p>
              </div>
              <div style={{border: '1px solid #ccc', padding: '0.5rem'}}>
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
    </div>
  );
}
