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
  explanation: z.string().describe("An explanation of the NumPy code and why it's the correct translation."),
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
  Provide the direct NumPy equivalent for that operation and a brief explanation.

  Examples:
  - Input: "A ⋅ B" -> Output: { operationName: "Matrix Multiplication", numpyCode: "A @ B", explanation: "The '@' operator performs matrix multiplication (dot product)." }
  - Input: "Aᵀ" -> Output: { operationName: "Transpose", numpyCode: "A.T", explanation: "The '.T' attribute returns the transpose of the array." }
  - Input: "cos(u, v)" -> Output: { operationName: "Cosine Similarity", numpyCode: "np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v))", explanation: "Cosine similarity is calculated as the dot product of the vectors divided by the product of their norms." }
  - Input: "C -> Rⁿ" -> Output: { operationName: "Vector Definition", numpyCode: "# No direct NumPy equivalent. This is a conceptual mapping.", explanation: "This notation represents defining a concept 'C' as a vector in an n-dimensional real number space. In NumPy, this would involve creating an array with 'n' elements, e.g., C = np.array([...])." }
  - Input: "minimize Σ ||pᵢ₊₁ - pᵢ||" -> Output: { operationName: "Traveling Salesperson Problem (TSP)", numpyCode: "# This is a complex optimization problem. A full solution requires a library like SciPy or a specialized solver.", explanation: "This formula represents the goal of the Traveling Salesperson Problem: to find the shortest possible route that visits each point 'p' in a set and returns to the origin. The NumPy equivalent would be part of a larger algorithm, not a single command." }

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
