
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
  isComplete: z.boolean().describe("A flag indicating if the AI believes the conversation has reached a satisfactory conclusion and is ready for synthesis."),
  summary: z.string().optional().describe("A summary of the problem defined, to be provided when isComplete is true."),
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

Analyze the conversation history. Do NOT repeat questions you have already asked.
- If the conversation is still broad, ask an insightful, probing question to guide the dialogue forward and help the user clarify their thinking. Set 'isComplete' to false.
- If the conversation has successfully narrowed down to a clear problem and a potential solution path (usually after 3-5 exchanges), your task is to conclude the dialogue. Set 'isComplete' to true, provide a brief summary of the problem, and give a final response like "This is a great foundation. I think we have enough to define an algorithm now."

Conversation History:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

Based on this, what is the best next step?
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
