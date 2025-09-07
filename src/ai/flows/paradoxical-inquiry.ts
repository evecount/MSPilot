'use server';

/**
 * @fileOverview A flow that uses generative AI to identify and explore inherent paradoxes within user requests.
 *
 * - paradoxicalInquiry - A function that handles the paradox identification and exploration process.
 * - ParadoxicalInquiryInput - The input type for the paradoxicalInquiry function.
 * - ParadoxicalInquiryOutput - The return type for the paradoxicalInquiry function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ParadoxicalInquiryInputSchema = z.object({
  request: z
    .string()
    .describe('The user request to analyze for inherent paradoxes.'),
});
export type ParadoxicalInquiryInput = z.infer<typeof ParadoxicalInquiryInputSchema>;

const ParadoxicalInquiryOutputSchema = z.object({
  paradoxIdentification: z.string().describe('The identified paradox within the user request.'),
  paradoxExploration: z.string().describe('An exploration of the identified paradox, broadening perspectives.'),
});
export type ParadoxicalInquiryOutput = z.infer<typeof ParadoxicalInquiryOutputSchema>;

export async function paradoxicalInquiry(input: ParadoxicalInquiryInput): Promise<ParadoxicalInquiryOutput> {
  return paradoxicalInquiryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'paradoxicalInquiryPrompt',
  input: {schema: ParadoxicalInquiryInputSchema},
  output: {schema: ParadoxicalInquiryOutputSchema},
  prompt: `You are an AI assistant designed to identify and explore paradoxes within user requests.

  User Request: {{{request}}}

  Identify the primary paradox within the user's request.  Then, explore the paradox, broadening perspectives and offering new insights.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const paradoxicalInquiryFlow = ai.defineFlow(
  {
    name: 'paradoxicalInquiryFlow',
    inputSchema: ParadoxicalInquiryInputSchema,
    outputSchema: ParadoxicalInquiryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
