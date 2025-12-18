
'use client';
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AppSidebar } from "@/components/AppSidebar";
import { comparativeAnalysis, type ComparativeAnalysisOutput } from "@/ai/flows/comparative-analysis";

const formSchema = z.object({
  concept: z.string().min(3, { message: "Please enter a concept." }),
});

export default function ParadoxicalInquiryPage() {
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
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Paradoxical Inquiry</h1>
        <p>
         Deconstruct a concept to find the opposing ideas held within it, revealing the tension that gives it meaning.
        </p>
         <div className="card" style={{ margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of opposition: Two opposing ideas are not a conflict to be won, but a tension to be held and transcended.</p>
            <p><strong>Cognitive Architecture:</strong> A concept can be modeled as a vector containing parallel but opposing internal forces, representing a paradox. <code>α ||Vᵢ||</code></p>
        </div>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <div className="card" style={{ height: '100%'}}>
              <h3>Deconstruction Tool</h3>
              <p>Enter a concept to find the paradox within.</p>
              <form onSubmit={form.handleSubmit(onSubmit)} style={{marginTop: '1rem', border: 'none', padding: 0, boxShadow: 'none'}}>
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
                  <div style={{marginTop: '2rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem'}}>
                      <div>
                          <h4>Paradox Found</h4>
                          <p>The core tension within "{form.getValues('concept')}" can be seen as a relationship between these two opposing poles:</p>
                      </div>
                      <div style={{marginTop: '1rem'}}>
                          <div className="card" style={{ marginBottom: '0.5rem'}}>
                              <h5>Pole A</h5>
                              <p>{result.conceptA}</p>
                          </div>
                          <div className="card">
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

          <div className="card">
              <h3>Mathematical Summation</h3>
              <p>The core logic of deconstruction.</p>
              <div>
                <h4>Define the Axiom (α)</h4>
                <p>The user provides the primary concept or axiom (α), which is then defined as a vector (c).</p>
                <code>α -> c</code>
              </div>
              <div>
                <h4>Deconstruct via Inverse Comparison</h4>
                <p>To find the internal paradox (||Vᵢ||), the tool compares the concept vector (c) to its generated inverse (c'). The analysis of this opposition reveals the core tension.</p>
                <code>cos(c, c') -> ||Vᵢ||</code>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
