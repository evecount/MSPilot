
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
import spinnerContent from '@/lib/spinner-content.json';
import { aiCuriosity } from './ai-curiosity';

const SpontaneousConversationInputSchema = z.object({
  topicId: z.string().describe('The ID of the topic selected from the spinner.'),
});
export type SpontaneousConversationInput = z.infer<typeof SpontaneousConversationInputSchema>;

const SpontaneousConversationOutputSchema = z.object({
  openingLine: z.string().describe('The insightful opening line from the AI to start the conversation.'),
  randomQuestions: z.array(z.string()).describe('A list of related, thought-provoking questions about the topic to display during the "spin".'),
});
export type SpontaneousConversationOutput = z.infer<typeof SpontaneousConversationOutputSchema>;


export async function spontaneousConversation(input: SpontaneousConversationInput): Promise<SpontaneousConversationOutput> {
  // If the special "AI Curiosity" topic is selected, generate a question dynamically.
  if (input.topicId === 'ai_curiosity') {
    const curiosity = await aiCuriosity();
    const content = spinnerContent.find(item => item.id === 'ai_curiosity')!;
    return {
      openingLine: curiosity.question,
      randomQuestions: content.randomQuestions,
    };
  }
  
  // Otherwise, retrieve the pre-written content from the JSON file.
  const content = spinnerContent.find(item => item.id === input.topicId);

  if (!content) {
    throw new Error(`Content for topic ID "${input.topicId}" not found.`);
  }

  return {
    openingLine: content.openingLine,
    randomQuestions: content.randomQuestions,
  };
}

    