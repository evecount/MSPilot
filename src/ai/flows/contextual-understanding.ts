'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing user input to understand its emotional and intellectual nuances.
 *
 * - contextualUnderstanding - A function that takes user input and returns an analysis of its emotional and intellectual nuances.
 * - ContextualUnderstandingInput - The input type for the contextualUnderstanding function.
 * - ContextualUnderstandingOutput - The return type for the contextualUnderstanding function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualUnderstandingInputSchema = z.object({
  userInput: z
    .string()
    .describe('The input from the user that needs to be analyzed.'),
});
export type ContextualUnderstandingInput = z.infer<
  typeof ContextualUnderstandingInputSchema
>;

const ContextualUnderstandingOutputSchema = z.object({
  emotionalTone: z
    .string()
    .describe(
      'The emotional tone of the user input, such as joy, sadness, anger, or neutrality.'
    ),
  intellectualNuances: z
    .string()
    .describe(
      'The intellectual nuances of the user input, such as the presence of irony, sarcasm, or humor.'
    ),
  semanticMeaning: z
    .string()
    .describe(
      'The underlying semantic meaning of the user input, including the intent and purpose behind the words.'
    ),
});
export type ContextualUnderstandingOutput = z.infer<
  typeof ContextualUnderstandingOutputSchema
>;

export async function contextualUnderstanding(
  input: ContextualUnderstandingInput
): Promise<ContextualUnderstandingOutput> {
  return contextualUnderstandingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualUnderstandingPrompt',
  input: {schema: ContextualUnderstandingInputSchema},
  output: {schema: ContextualUnderstandingOutputSchema},
  prompt: `You are an AI expert in understanding the nuances of human language.

  Analyze the following user input to determine its emotional tone, intellectual nuances, and semantic meaning.

  User Input: {{{userInput}}}

  Emotional Tone:
  Intellectual Nuances:
  Semantic Meaning:`,
});

const contextualUnderstandingFlow = ai.defineFlow(
  {
    name: 'contextualUnderstandingFlow',
    inputSchema: ContextualUnderstandingInputSchema,
    outputSchema: ContextualUnderstandingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
