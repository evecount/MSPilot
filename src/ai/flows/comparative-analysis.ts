
'use server';

/**
 * @fileOverview A flow that uses generative AI to analyze the semantic relationship between two concepts using cosine similarity.
 *
 * - comparativeAnalysis - A function that handles the conceptual comparison.
 * - ComparativeAnalysisInput - The input type for the comparativeAnalysis function.
 * - ComparativeAnalysisOutput - The return type for the comparativeAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComparativeAnalysisInputSchema = z.object({
  conceptA: z.string().describe('The first concept to analyze.'),
  conceptB: z.string().describe('The second concept to analyze.'),
});
export type ComparativeAnalysisInput = z.infer<typeof ComparativeAnalysisInputSchema>;

const ComparativeAnalysisOutputSchema = z.object({
  conceptA: z.string().describe('The first concept, potentially rephrased for clarity by the AI.'),
  conceptB: z.string().describe('The second concept, potentially rephrased for clarity by the AI.'),
  cosineSimilarity: z.number().min(-1).max(1).describe('The cosine similarity score between -1 and 1.'),
  interpretation: z.string().describe('The geometric interpretation of the similarity score (e.g., same direction, orthogonal, opposite directions).'),
  coherenceOutcome: z.string().describe('An analysis of the relationship, such as "Maximum Redundancy," "Zero Redundancy," or "Maximum Dissipation."'),
  explanation: z.string().describe('A detailed explanation of how the two concepts relate based on the analysis.'),
});
export type ComparativeAnalysisOutput = z.infer<typeof ComparativeAnalysisOutputSchema>;

export async function comparativeAnalysis(input: ComparativeAnalysisInput): Promise<ComparativeAnalysisOutput> {
  return comparativeAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'comparativeAnalysisPrompt',
  input: {schema: ComparativeAnalysisInputSchema},
  output: {schema: ComparativeAnalysisOutputSchema},
  prompt: `You are an AI expert in vector space analysis and semantics. Your task is to analyze two concepts, determine their relationship in a high-dimensional vector space, and explain it using the principles of Cosine Similarity.

First, clarify or rephrase the input concepts if needed to make them more distinct or clearer for comparison. Output these as conceptA and conceptB.

Then, you will simulate calculating the Cosine Similarity between the vector representations of Concept A and Concept B.
- If they are nearly identical in meaning (e.g., "move a package" and "transport a box"), the score should be close to 1.
- If they are unrelated (e.g., "boiling water" and "the theory of relativity"), the score should be close to 0.
- If they are opposite in meaning (e.g., "creation" and "destruction"), the score should be close to -1.

Based on the calculated score, provide the geometric interpretation and a "Coherence Outcome" based on these rules:
- Score > 0.8: "Maximum Redundancy". The concepts are effectively the same.
- Score between -0.2 and 0.2: "Zero Redundancy". The concepts are fundamentally independent or orthogonal.
- Score < -0.8: "Maximum Dissipation". The concepts are fundamentally contradictory.
- Other scores: Provide an intermediate interpretation.

Finally, provide a clear explanation for the user.

Original Concept A: {{{conceptA}}}
Original Concept B: {{{conceptB}}}
`,
});

const comparativeAnalysisFlow = ai.defineFlow(
  {
    name: 'comparativeAnalysisFlow',
    inputSchema: ComparativeAnalysisInputSchema,
    outputSchema: ComparativeAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
