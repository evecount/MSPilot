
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
  history: z.string().describe("The user's conversation, formatted as a JSON string containing a 'topic' and a 'messages' array."),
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

You will receive a conversation history containing an initial 'topic' (which is a question) and a user's 'answer' to it.

Your goal is to generate a simple, 2-step "Mathematical Summation" that algorithmically links the question and the answer.

1.  **Analyze Inputs:** The 'topic' is Concept A. The user's response in the 'messages' is Concept B.
2.  **Assign a Problem ID:** Assign a unique, random, integer Problem ID between 1 and 1000.
3.  **Define a Title & Description:** Create a title and a one-sentence description that synthesizes Concept A and Concept B into a new, single idea.
4.  **Create the 2-Step Summation:**
    *   **Step 1: Dimensional Analysis:** Describe how both the AI's question (Concept A) and the user's answer (Concept B) can be defined as distinct vectors in a conceptual space. Use the 'BoxSelect' icon, 'Dimensional Analysis' title, and 'C -> Rⁿ' formula.
    *   **Step 2: Creative Synthesis:** Describe how these two vectors are blended to create a new, emergent concept. Use the 'Blend' icon, 'Creative Synthesis' title, and 'blend(c₁, c₂) -> cₙ' formula.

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
