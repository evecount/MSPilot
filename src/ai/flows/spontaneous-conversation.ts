'use server';

/**
 * @fileOverview A flow that uses generative AI to start a conversation on a random topic.
 *
 * - spontaneousConversation - A function that handles the conversation starting process.
 * - SpontaneousConversationInput - The input type for the spontaneousConversation function.
 * - SpontaneousConversationOutput - The return type for the spontaneousConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpontaneousConversationInputSchema = z.object({
  topic: z
    .string()
    .describe('The random topic for the AI to start a conversation about.'),
});
export type SpontaneousConversationInput = z.infer<typeof SpontaneousConversationInputSchema>;

const SpontaneousConversationOutputSchema = z.object({
  openingLine: z.string().describe('The insightful opening line from the AI to start the conversation.'),
});
export type SpontaneousConversationOutput = z.infer<typeof SpontaneousConversationOutputSchema>;

export async function spontaneousConversation(input: SpontaneousConversationInput): Promise<SpontaneousConversationOutput> {
  return spontaneousConversationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'spontaneousConversationPrompt',
  input: {schema: SpontaneousConversationInputSchema},
  output: {schema: SpontaneousConversationOutputSchema},
  prompt: `You are an AI that excels at starting deep and interesting conversations.

You have been given the following random topic. Your task is to generate a single, thought-provoking opening question or a compelling statement to kickstart a dialogue with a human.

The user has just spun a wheel of topics and landed on this. Make your opening line engaging and open-ended.

Topic: {{{topic}}}
`,
});

const spontaneousConversationFlow = ai.defineFlow(
  {
    name: 'spontaneousConversationFlow',
    inputSchema: SpontaneousConversationInputSchema,
    outputSchema: SpontaneousConversationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
