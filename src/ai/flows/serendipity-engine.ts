
'use server';

/**
 * @fileOverview A flow that uses generative AI to synthesize a new algorithm from a user's interaction history.
 *
 * - serendipityEngine - A function that handles the algorithm synthesis.
 * - SerendipityEngineInput - The input type for the serendipityEngine function.
 * - SerendipityEngineOutput - The return type for the serendipityEngine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { CORE_ALGORITHMS } from '@/lib/core-algorithms';

const SerendipityEngineInputSchema = z.object({
  history: z.string().describe("A user's conversation, formatted as a JSON string containing a 'topic' and a 'messages' array. The last message in the array is the user's answer to the topic."),
});
export type SerendipityEngineInput = z.infer<typeof SerendipityEngineInputSchema>;

const SummationStepSchema = z.object({
    title: z.string().describe("The title of this step in the algorithm, referencing one of the core MS Pilot algorithms (e.g., 'Concept Definition', 'Relational Measurement')."),
    description: z.string().describe("A brief description of what this step does."),
    formula: z.string().describe("The mathematical formula representing this step (e.g., 'C -> Rⁿ', 'cos(u, v)')."),
});

const SerendipityEngineOutputSchema = z.object({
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
  prompt: `You are an AI that demonstrates how algorithms are methods of thought. Your task is to show the algorithmic connection between a question and a "squishy" human answer.

An algorithm is a METHOD of finding an answer, not the answer itself.

You will receive a conversation history containing an initial 'topic' (a question) and the user's 'answer' to it, which is the final message in the history.

Core Algorithms available for you to use in the summation:
${CORE_ALGORITHMS.map(a => `- ${a.title}: ${a.description} - Formula: ${a.formula || 'N/A'}`).join('\n')}

**CRITICAL INSTRUCTIONS:**
1.  **DECONSTRUCT THE ANSWER:** Your primary job is to analyze the USER'S ANSWER (the last message in the history). Identify the core concepts, the logic, and the relationships they proposed. If they use words like "angle," "distance," "connection," "depends on," treat that as a direct instruction for which core algorithms to use.
2.  **CREATE A CUSTOM SUMMATION:** Build a step-by-step 'summation' that is a DIRECT reflection of the user's logic. DO NOT use a generic or pre-canned algorithm. The summation must explain the intellectual leap from the question to the user's specific answer. The summation must be 2 to 5 steps long.
3.  **SYNTHESIZE A TITLE & DESCRIPTION:** Based on the user's unique answer, create a new title and description that synthesizes the original question and the user's answer into a single, new idea.

EXAMPLE:
- **Question:** "What does 'I'm fine' really mean?"
- **User's Answer:** "it depends on the person and how well you also know them. if you know them really well then you can assume there is an angle of deviation away from the true meaning of 'i am fine'"
- **Your Analysis:** The user introduced "angle of deviation" and "how well you know them" (context). This is a clear instruction.
- **Your Synthesized Summation should be:**
    - Step 1: Dimensional Analysis - Define the vector for the "true meaning" of 'I'm fine'.
    - Step 2: Contextual Understanding - Create a context vector based on "how well you know them."
    - Step 3: Comparative Analysis - Measure the "angle of deviation" (cosine similarity) between the stated phrase and the true meaning, modified by the context vector.

Now, apply this rigorous process to the following conversation.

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
