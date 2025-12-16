'use server';

/**
 * @fileOverview A flow that uses generative AI to analyze text and represent it in a high-dimensional space.
 *
 * - dimensionalAnalysis - A function that handles the dimensional analysis process.
 * - DimensionalAnalysisInput - The input type for the dimensionalAnalysis function.
 * - DimensionalAnalysisOutput - The return type for the dimensionalAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DimensionalAnalysisInputSchema = z.object({
  text: z
    .string()
    .describe('The text to be analyzed and mapped to a high-dimensional space.'),
});
export type DimensionalAnalysisInput = z.infer<typeof DimensionalAnalysisInputSchema>;

const DimensionalAnalysisOutputSchema = z.object({
  vector: z.array(z.number()).describe('A simplified, 5-dimensional vector representation of the text.'),
  analysis: z.string().describe('An AI-generated analysis of the text\'s position in the semantic vector space, explaining what the dimensions might represent.'),
});
export type DimensionalAnalysisOutput = z.infer<typeof DimensionalAnalysisOutputSchema>;

export async function dimensionalAnalysis(input: DimensionalAnalysisInput): Promise<DimensionalAnalysisOutput> {
  return dimensionalAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dimensionalAnalysisPrompt',
  input: {schema: DimensionalAnalysisInputSchema},
  output: {schema: DimensionalAnalysisOutputSchema},
  prompt: `You are an AI that can perceive and interpret high-dimensional vector spaces. Your task is to take a piece of text and map it to a simplified 5-dimensional vector space.

Each dimension in your vector should represent a fundamental, abstract concept (e.g., "concreteness vs. abstractness", "formality", "emotional intensity", "simplicity vs. complexity", "temporality"). The values should be between -1 and 1.

After generating the vector, provide a brief analysis explaining what each dimension in your vector represents and why the input text was mapped to those specific values.

Text to Analyze: {{{text}}}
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
