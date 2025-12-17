"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { comparativeAnalysis, type ComparativeAnalysisOutput } from "@/ai/flows/comparative-analysis";

const formSchema = z.object({
  concept: z.string().min(3, { message: "Please enter a concept." }),
});

export default function ParadoxicalInquiryClient() {
  const [result, setResult] = useState<ComparativeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      concept: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await comparativeAnalysis({
        conceptA: values.concept,
        conceptB: `The exact opposite of: ${values.concept}`
      });
      setResult(output);
    } catch (error) {
      console.error(error);
      alert("An error occurred. Failed to get analysis. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={{border: '2px solid #ccc', padding: '1rem', height: '100%'}}>
        <h3>Deconstruction Tool</h3>
        <p>Enter a concept to find the paradox within.</p>
        <form onSubmit={form.handleSubmit(onSubmit)} style={{marginTop: '1rem'}}>
            <textarea
                placeholder="e.g., 'Creative Freedom'"
                style={{minHeight: '100px', width: '100%', marginBottom: '1rem'}}
                {...form.register("concept")}
            />
             {form.formState.errors.concept && <p style={{color: 'red'}}>{form.formState.errors.concept.message}</p>}
            <button type="submit" disabled={isLoading} style={{width: '100%'}}>
                {isLoading ? "Deconstructing..." : "Find The Paradox"}
            </button>
        </form>
  
        {result && (
            <div style={{marginTop: '2rem', borderTop: '2px solid #ccc', paddingTop: '1rem'}}>
                <div>
                    <h4>Paradox Found</h4>
                    <p>The core tension within "{form.getValues('concept')}" can be seen as a relationship between these two opposing poles:</p>
                </div>
                <div style={{marginTop: '1rem'}}>
                    <div style={{border: '2px solid #eee', padding: '0.5rem', marginBottom: '0.5rem'}}>
                        <h5>Pole A</h5>
                        <p>{result.conceptA}</p>
                    </div>
                    <div style={{border: '2px solid #eee', padding: '0.5rem'}}>
                         <h5>Pole B</h5>
                        <p>{result.conceptB}</p>
                    </div>
                </div>
                <div style={{marginTop: '1rem'}}>
                <h4>Explanation of the Paradox</h4>
                <p>{result.explanation}</p>
                </div>
            </div>
        )}
    </div>
  );
}
