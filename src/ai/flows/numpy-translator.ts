'use server';

/**
 * @fileOverview A flow that translates a linear algebra formula into NumPy code.
 *
 * - numpyTranslator - A function that handles the translation.
 * - NumpyTranslatorInput - The input type for the function.
 * - NumpyTranslatorOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const NumpyTranslatorInputSchema = z.object({
  formula: z.string().describe("The linear algebra formula to translate, e.g., 'A ⋅ B', 'Aᵀ', 'cos(u, v)'.")
});
export type NumpyTranslatorInput = z.infer<typeof NumpyTranslatorInputSchema>;

const NumpyTranslatorOutputSchema = z.object({
  operationName: z.string().describe("The name of the identified linear algebra operation or the algorithm it represents."),
  numpyCode: z.string().describe("The equivalent NumPy code snippet."),
  linearAlgebraExplanation: z.string().describe("The dry, technical explanation of the mathematical operation."),
  conceptualExplanation: z.string().describe("The MS Pilot conceptual explanation, focusing on what the operation means for vector concepts."),
});
export type NumpyTranslatorOutput = z.infer<typeof NumpyTranslatorOutputSchema>;

export async function numpyTranslator(input: NumpyTranslatorInput): Promise<NumpyTranslatorOutput> {
  return numpyTranslatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'numpyTranslatorPrompt',
  input: { schema: NumpyTranslatorInputSchema },
  output: { schema: NumpyTranslatorOutputSchema },
  prompt: `You are an expert AI that translates mathematical and linear algebra expressions into executable Python NumPy code. You can also identify the conceptual algorithm that a formula represents.

  Analyze the user's input formula. Identify the core mathematical operation or the algorithm it represents.
  Provide the direct NumPy equivalent for that operation.
  
  Then, provide TWO explanations:
  1.  **linearAlgebraExplanation**: A dry, technical definition of the mathematical operation.
  2.  **conceptualExplanation**: The MS Pilot framework explanation. Describe what this operation REPRESENTS in terms of vector concepts, semantic distance, alignment, etc.

  Examples:
  - Input: "cos(u, v)"
    - operationName: "Cosine Similarity"
    - numpyCode: "np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v))"
    - linearAlgebraExplanation: "Calculates the dot product of two vectors and divides it by the product of their L2 norms (magnitudes)."
    - conceptualExplanation: "This measures the 'conceptual alignment' or 'angle' between two vectors, 'u' and 'v'. A score of 1 means they point in the same direction (high similarity), while 0 means they are orthogonal (unrelated)."
  
  - Input: "minimize Σ ||pᵢ₊₁ - pᵢ||"
    - operationName: "Traveling Salesperson Problem (TSP)"
    - numpyCode: "# This is a complex optimization problem. A full solution requires a library like SciPy or a specialized solver."
    - linearAlgebraExplanation: "This formula represents the objective of minimizing the sum of Euclidean distances between a sequence of points in a path."
    - conceptualExplanation: "This is the core of route optimization. It seeks to find the shortest possible path between multiple vector locations, a fundamental problem in logistics and network analysis."

  User's formula to translate:
  "{{{formula}}}"
  `,
});

const numpyTranslatorFlow = ai.defineFlow(
  {
    name: 'numpyTranslatorFlow',
    inputSchema: NumpyTranslatorInputSchema,
    outputSchema: NumpyTranslatorOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
