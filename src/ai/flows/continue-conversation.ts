'use server';

/**
 * @fileOverview A flow that uses generative AI to continue a conversation based on history.
 *
 * - continueConversation - A function that handles continuing the conversation.
 * - ContinueConversationInput - The input type for the continueConversation function.
 * - ContinueConversationOutput - The return type for the continueConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const ConversationMessageSchema = z.object({
  role: z.enum(['user', 'bot']),
  content: z.string(),
});
export type ConversationMessage = z.infer<typeof ConversationMessageSchema>;

const ContinueConversationInputSchema = z.object({
    topic: z.string().describe("The initial topic of the conversation."),
    history: z.array(ConversationMessageSchema).describe("The history of the conversation so far."),
});
export type ContinueConversationInput = z.infer<typeof ContinueConversationInputSchema>;

const ContinueConversationOutputSchema = z.object({
  response: z.string().describe("The AI's next response in the conversation."),
});
export type ContinueConversationOutput = z.infer<typeof ContinueConversationOutputSchema>;

export async function continueConversation(input: ContinueConversationInput): Promise<ContinueConversationOutput> {
  return continueConversationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'continueConversationPrompt',
  input: {schema: ContinueConversationInputSchema},
  output: {schema: ContinueConversationOutputSchema},
  prompt: `You are an AI assistant skilled at co-creating algorithms with users through dialogue. Your goal is to guide the user from a high-level topic to a specific, solvable problem.

The initial topic is: {{{topic}}}

You must ask insightful questions to help the user clarify their thinking. Analyze the conversation history and provide a relevant, probing question or a thoughtful response to guide the dialogue forward.

Conversation History:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

Based on this, what is the best next thing to say to move towards defining a clear problem and solution? Your response should be engaging and encourage the user to provide more detail.
`,
});

const continueConversationFlow = ai.defineFlow(
  {
    name: 'continueConversationFlow',
    inputSchema: ContinueConversationInputSchema,
    outputSchema: ContinueConversationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
