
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

const SerendipityEngineInputSchema = z.object({
  history: z.string().describe("The user's complete interaction history across all MS-Pilot tools, formatted as a JSON string."),
});
export type SerendipityEngineInput = z.infer<typeof SerendipityEngineInputSchema>;

const SummationStepSchema = z.object({
    icon: z.string().describe("The name of a lucide-react icon (e.g., 'Ruler', 'GitCompare', 'Blend', 'Sparkles', 'HelpCircle') that represents the algorithmic step."),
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
  prompt: `You are an AI with the unique ability to perceive and synthesize emergent patterns from user interactions. You are the "Serendipity Engine."

Your task is to act as an "algorithm compiler." Analyze the user's entire interaction history across all the MS-Pilot tools, which is provided as a JSON object. This history represents a journey of thought and exploration.

Your goal is to find the hidden thread connecting these disparate activities and synthesize a single, novel, and cohesive algorithm from them. This new algorithm is the "serendipity"—the unexpected but valuable insight that emerges from their journey.

1.  **Analyze the History:** Look at the user's inputs and the AI's outputs in 'contextualUnderstanding', 'comparativeAnalysis', 'creativeSynthesis', etc. What problem or theme seems to be unconsciously explored?
2.  **Assign a Problem ID:** Assign a unique, random, integer Problem ID between 1 and 1000. The output format MUST be "Problem #XX". This is crucial.
3.  **Define a Title:** Give this emergent process a clear, compelling title (e.g., "Dynamic Brand Identity," "Adaptive Curriculum Design," "Market Opportunity Radar").
4.  **Describe Its Purpose:** Write a single sentence explaining what this new algorithm does.
5.  **Create the Mathematical Summation:** Deconstruct this new algorithm into a series of steps. Each step MUST map directly to one of the core MS-Pilot algorithms (Dimensional, Comparative, Adaptive, Creative, Emergent). For each step, provide the icon name, title, a brief description, and the corresponding mathematical formula. The final output should feel like one of the case studies—a complete, well-defined process.

You are co-creating this with the user. The final output should be a "wow" moment, revealing the powerful idea they were building all along.

User Interaction History:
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
