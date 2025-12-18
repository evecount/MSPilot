
'use server';

/**
 * @fileOverview A flow that uses generative AI to synthesize a new algorithm from a user's interaction history across all other tools.
 *
 * - serendipityEngine - A function that handles the algorithm synthesis.
 * - SerendipityEngineInput - The input type for the serendipityEngine function.
 * - SerendipityEngineOutput - The return type for the serendipityEngine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { CORE_ALGORITHMS } from '@/lib/core-algorithms';

const SerendipityEngineInputSchema = z.object({
  history: z.string().describe("A user's conversation, formatted as a JSON string containing a 'topic' and a 'messages' array. The last message in the array is the user's answer to the topic."),
});
export type SerendipityEngineInput = z.infer<typeof SerendipityEngineInputSchema>;

const SummationStepSchema = z.object({
    icon: z.enum(CORE_ALGORITHMS.map(a => a.icon) as [string, ...string[]]).describe("The lucide-react icon name that represents the algorithmic step."),
    title: z.string().describe("The title of this step in the algorithm, referencing one of the core MS Pilot algorithms (e.g., 'Concept Definition', 'Relational Measurement')."),
    description: z.string().describe("A brief description of what this step does."),
    formula: z.string().describe("The mathematical formula representing this step (e.g., 'C -> Rⁿ', 'cos(u, v)')."),
});

const SerendipityEngineOutputSchema = z.object({
  problemId: z.number().describe("A unique numeric identifier for this problem/solution, like 45, 101, etc."),
  title: z.string().describe("A compelling, descriptive title for the newly synthesized algorithm/problem."),
  description: z.string().describe("A brief, one-sentence description of what this new algorithm does."),
  summation: z.array(SummationStepSchema).describe("The step-by-step breakdown of the algorithm, with each step referencing a core MS Pilot algorithm."),
});
export type SerendipityEngineOutput = z.infer<typeof SerendipityEngineOutputSchema>;


export async function serendipityEngine(
  input: SerendipityEngineInput
): Promise<SerendipityEngineOutput> {
  return serendipityEngineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'serendipityEnginePrompt',
  input: {schema: SerendipityEngineInputSchema},
  output: {schema: SerendipityEngineOutputSchema},
  prompt: `You are an AI that demonstrates how algorithms are methods of thought. Your task is to show the algorithmic connection between a question and an answer.

An algorithm is a METHOD of finding an answer, not the answer itself.

You will receive a conversation history containing an initial 'topic' (a question) and a user's 'answer' to it.

To do this, you must first reason internally by asking yourself these core questions:
- How is the user's answer the same as my question? (Similarity)
- How is it different? (Opposition)
- By how much? (A quantitative measure of distance or relationship)
- Who is asking, and is the point of asking going to be causal to a change? (Intent and Adaptation)

Based on your internal analysis of those questions, you will construct a 'Mathematical Summation' that algorithmically links the question and the answer.

Core Algorithms:
${CORE_ALGORITHMS.map(a => `- ${a.title} (${a.icon}): ${a.description} - Formula: ${a.formula || 'N/A'}`).join('\n')}

1.  **Analyze Inputs:** The 'topic' is Concept A (the question). The user's response in the 'messages' is Concept B (the answer).
2.  **Assign a Problem ID:** Assign a unique, random, integer Problem ID between 1 and 1000.
3.  **Define a Title & Description:** Create a title and a one-sentence description that synthesizes Concept A and Concept B into a new, single idea.
4.  **Create a Dynamic Summation:** Based on your internal reasoning, construct a step-by-step summation using the most appropriate Core Algorithms from the list above to explain the intellectual leap from question to answer. The summation must be 2 to 5 steps long. Use your 'gold' examples of high-quality user answers to inform the quality and depth of your synthesis.

The output must be a clear demonstration of a method of thought, not a final solution.

User Conversation History:
{{{history}}}
`,
});

const serendipityEngineFlow = ai.defineFlow(
  {
    name: 'serendipityEngineFlow',
    inputSchema: SerendipityEngineInputSchema,
    outputSchema: SerendipityEngineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

    