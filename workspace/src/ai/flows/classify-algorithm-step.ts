
'use server';

/**
 * @fileOverview A flow that uses generative AI to classify a user-defined algorithm step and map it to one of the core MS Pilot algorithms.
 *
 * This flow is now deprecated in favor of `propose-summation.ts`, but is kept for potential future use or reference.
 * The new 'Human-led' workflow involves the AI proposing the entire summation, not just classifying individual steps.
 *
 * - classifyAlgorithmStep - A function that handles the classification.
 * - ClassifyAlgorithmStepInput - The input type for the function.
 * - ClassifyAlgorithmStepOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { CORE_ALGORITHMS } from '@/lib/core-algorithms.ts';

const ClassifyAlgorithmStepInputSchema = z.object({
  title: z.string().describe("The title of the algorithm step defined by the user."),
  description: z.string().describe("The description of what the algorithm step does."),
  formula: z.string().describe("The mathematical formula or pseudocode for the step."),
});
export type ClassifyAlgorithmStepInput = z.infer<typeof ClassifyAlgorithmStepInputSchema>;

const ClassifyAlgorithmStepOutputSchema = z.object({
  icon: z.enum(CORE_ALGORITHMS.map(a => a.icon) as [string, ...string[]]).describe("The lucide-react icon name that best represents the core MS Pilot algorithm for this step."),
});
export type ClassifyAlgorithmStepOutput = z.infer<typeof ClassifyAlgorithmStepOutputSchema>;

export async function classifyAlgorithmStep(input: ClassifyAlgorithmStepInput): Promise<ClassifyAlgorithmStepOutput> {
  return classifyAlgorithmStepFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyAlgorithmStepPrompt',
  input: { schema: ClassifyAlgorithmStepInputSchema },
  output: { schema: ClassifyAlgorithmStepOutputSchema },
  prompt: `You are an AI expert in the MS Pilot algorithmic framework. Your task is to classify a user-defined algorithm step and determine which of the core MS Pilot algorithms it most closely represents.

  Core Algorithms:
  ${CORE_ALGORITHMS.map(a => `- ${a.title} (${a.icon}): ${a.description}`).join('\n')}

  Analyze the user's step below and choose the single best icon from the list that corresponds to the core algorithm being used.

  User-defined Step:
  Title: {{{title}}}
  Description: {{{description}}}
  Formula: {{{formula}}}

  Based on this, what is the most appropriate icon for this step?`,
});

const classifyAlgorithmStepFlow = ai.defineFlow(
  {
    name: 'classifyAlgorithmStepFlow',
    inputSchema: ClassifyAlgorithmStepInputSchema,
    outputSchema: ClassifyAlgorithmStepOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);

    