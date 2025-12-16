'use server';

/**
 * @fileOverview A flow that uses generative AI to analyze two different concepts, represent them in a high-dimensional space, and measure their structural "entanglement".
 *
 * - dimensionalAnalysis - A function that handles the dimensional analysis process for two concepts.
 * - DimensionalAnalysisInput - The input type for the dimensionalAnalysis function.
 * - DimensionalAnalysisOutput - The return type for the dimensionalAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DimensionalAnalysisInputSchema = z.object({
  problemA: z
    .string()
    .describe('The first problem or concept to be analyzed.'),
  problemB: z
    .string()
    .describe('The second, seemingly different problem or concept to be analyzed.'),
});
export type DimensionalAnalysisInput = z.infer<typeof DimensionalAnalysisInputSchema>;

const DimensionalAnalysisOutputSchema = z.object({
  entanglementScore: z.number().min(0).max(1).describe('A score from 0 (completely unrelated) to 1 (perfectly entangled) representing the structural similarity of the two problems. This is an abstraction of vector distance.'),
  analysis: z.string().describe('An AI-generated analysis explaining how the two seemingly different problems are structurally similar or "entangled" at an algorithmic level.'),
});
export type DimensionalAnalysisOutput = z.infer<typeof DimensionalAnalysisOutputSchema>;

export async function dimensionalAnalysis(input: DimensionalAnalysisInput): Promise<DimensionalAnalysisOutput> {
  return dimensionalAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dimensionalAnalysisPrompt',
  input: {schema: DimensionalAnalysisInputSchema},
  output: {schema: DimensionalAnalysisOutputSchema},
  prompt: `You are an AI that can perceive and interpret high-dimensional vector spaces. Your task is to take two seemingly different problems, treat them as algorithms, and reveal their hidden structural similarity (their "entanglement").

For example, "making a burger faster" and "car manufacturing efficiency" are the same problem: optimizing a multi-stage assembly line.

1.  Analyze the two problems provided below.
2.  Abstract each one into its core algorithmic components.
3.  Determine their structural similarity.
4.  Produce an "Entanglement Score" from 0 (totally unrelated) to 1 (structurally identical). This is your conceptual measurement of the distance between their vectors.
5.  Provide a clear, insightful analysis explaining the hidden connection or "entanglement" between them. Reveal the underlying algorithm they both share.

Problem A: {{{problemA}}}
Problem B: {{{problemB}}}
`,
});

const dimensionalAnalysisFlow = ai.defineFlow(
  {
    name: 'dimensionalAnalysisFlow',
    inputSchema: DimensionalAnalysisInputSchema,
    outputSchema: DimensionalAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
