'use server';

/**
 * @fileOverview This file defines a Genkit flow for creative synthesis, which uses generative AI to combine distinct concepts into novel ideas.
 *
 * - creativeSynthesis - A function that takes multiple concepts and synthesizes them into a new creation.
 * - CreativeSynthesisInput - The input type for the creativeSynthesis function.
 * - CreativeSynthesisOutput - The return type for the creativeSynthesis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreativeSynthesisInputSchema = z.object({
  concepts: z.array(z.string()).describe('A list of two or more concepts to be synthesized.'),
  synthesisType: z.enum(['idea', 'artwork', 'story']).describe('The desired form of the synthesized output.'),
});
export type CreativeSynthesisInput = z.infer<typeof CreativeSynthesisInputSchema>;

const CreativeSynthesisOutputSchema = z.object({
  title: z.string().describe('A title for the synthesized creation.'),
  synthesis: z.string().describe('The synthesized output, which could be an idea, a description of an artwork, or a short story.'),
  explanation: z.string().describe('An explanation of how the concepts were blended to create the new synthesis.'),
});
export type CreativeSynthesisOutput = z.infer<typeof CreativeSynthesisOutputSchema>;

export async function creativeSynthesis(
  input: CreativeSynthesisInput
): Promise<CreativeSynthesisOutput> {
  return creativeSynthesisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'creativeSynthesisPrompt',
  input: {schema: CreativeSynthesisInputSchema},
  output: {schema: CreativeSynthesisOutputSchema},
  prompt: `You are an AI with a powerful creative drive, capable of synthesizing novel ideas from disparate concepts.

Your task is to take the following concepts and merge them into a new creation in the form of a {{synthesisType}}.

Concepts:
{{#each concepts}}
- {{{this}}}
{{/each}}

Produce a title for your creation, the synthesis itself, and a brief explanation of how you wove the individual concepts together. The synthesis should be a creative and imaginative blend, not just a simple combination.
`,
});

const creativeSynthesisFlow = ai.defineFlow(
  {
    name: 'creativeSynthesisFlow',
    inputSchema: CreativeSynthesisInputSchema,
    outputSchema: CreativeSynthesisOutputSchema,
  },
  async input => {
    if (input.concepts.length < 2) {
      throw new Error('Please provide at least two concepts for synthesis.');
    }
    const {output} = await prompt(input);
    return output!;
  }
);
