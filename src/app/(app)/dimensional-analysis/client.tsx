'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { dimensionalAnalysis, type DimensionalAnalysisOutput } from '@/ai/flows/dimensional-analysis';

const formSchema = z.object({
  problemA: z.string().min(10, {
    message: 'Please enter at least 10 characters.',
  }),
  problemB: z.string().min(10, {
    message: 'Please enter at least 10 characters.',
  }),
});

export default function DimensionalAnalysisClient() {
  const [result, setResult] = useState<DimensionalAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
    } catch (error) {
      console.error(error);
      alert('An error occurred. Failed to get analysis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <h3>Entanglement Measurement</h3>
            <p>Enter two seemingly different problems to reveal their shared algorithmic core.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '1rem 0' }}>
                <div>
                    <label htmlFor="problemA">Problem A</label>
                    <textarea
                        id="problemA"
                        placeholder="e.g., 'Making a burger faster'"
                        style={{minHeight: '100px', width: '100%'}}
                        {...form.register("problemA")}
                    />
                    {form.formState.errors.problemA && <p style={{color: 'red'}}>{form.formState.errors.problemA.message}</p>}
                </div>
                <div>
                    <label htmlFor="problemB">Problem B</label>
                    <textarea
                        id="problemB"
                        placeholder="e.g., 'Improving car manufacturing efficiency'"
                        style={{minHeight: '100px', width: '100%'}}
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
          <div style={{marginTop: '2rem', borderTop: '1px solid #ccc', paddingTop: '1rem'}}>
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

            <div>
                <h4>Explanation of Entanglement</h4>
                <p>{result.analysis}</p>
            </div>
          </div>
        )}
    </div>
  );
}
