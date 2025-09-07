'use server';

/**
 * @fileOverview This file defines a Genkit flow for adaptive anticipation, which uses generative AI to foresee user requirements based on past interactions.
 *
 * - adaptiveAnticipation - A function that uses generative AI to anticipate user needs and provide proactive support.
 * - AdaptiveAnticipationInput - The input type for the adaptiveAnticipation function, including user interaction history.
 * - AdaptiveAnticipationOutput - The return type for the adaptiveAnticipation function, providing suggestions and support.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveAnticipationInputSchema = z.object({
  interactionHistory: z
    .string()
    .describe('A log of the user interactions, including queries and actions.'),
});
export type AdaptiveAnticipationInput = z.infer<typeof AdaptiveAnticipationInputSchema>;

const AdaptiveAnticipationOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('AI-generated suggestions based on user interaction history.'),
  supportMessage: z
    .string()
    .describe('A proactive support message to assist the user.'),
});
export type AdaptiveAnticipationOutput = z.infer<typeof AdaptiveAnticipationOutputSchema>;

export async function adaptiveAnticipation(
  input: AdaptiveAnticipationInput
): Promise<AdaptiveAnticipationOutput> {
  return adaptiveAnticipationFlow(input);
}

const adaptiveAnticipationPrompt = ai.definePrompt({
  name: 'adaptiveAnticipationPrompt',
  input: {schema: AdaptiveAnticipationInputSchema},
  output: {schema: AdaptiveAnticipationOutputSchema},
  prompt: `You are an AI assistant designed to anticipate user needs based on their past interactions. Analyze the user interaction history and provide relevant suggestions and a proactive support message.

User Interaction History: {{{interactionHistory}}}

Based on this history, what are some potential needs or questions the user might have? What kind of support can be offered?

Suggestions: (Provide a list of suggestions the user might find helpful)
Support Message: (Provide a proactive support message to assist the user)
`,
});

const adaptiveAnticipationFlow = ai.defineFlow(
  {
    name: 'adaptiveAnticipationFlow',
    inputSchema: AdaptiveAnticipationInputSchema,
    outputSchema: AdaptiveAnticipationOutputSchema,
  },
  async input => {
    const {output} = await adaptiveAnticipationPrompt(input);
    return output!;
  }
);
