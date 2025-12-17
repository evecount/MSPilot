
'use server';

/**
 * @fileOverview A flow that uses generative AI to propose a full 'Mathematical Summation' for a given problem description.
 *
 * - proposeSummation - A function that handles proposing the summation.
 * - ProposeSummationInput - The input type for the function.
 * - ProposeSummationOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { CORE_ALGORITHMS } from '@/lib/core-algorithms';

const ProposeSummationInputSchema = z.object({
  title: z.string().describe("The title of the problem or algorithm."),
  description: z.string().describe("A one-sentence description of what the algorithm should do."),
});
export type ProposeSummationInput = z.infer<typeof ProposeSummationInputSchema>;

const SummationStepSchema = z.object({
    icon: z.enum(CORE_ALGORITHMS.map(a => a.icon) as [string, ...string[]]).describe("The lucide-react icon name that best represents the core MS Pilot algorithm for this step."),
    title: z.string().describe("The title of this step in the algorithm, referencing one of the core MS Pilot algorithms (e.g., 'Concept Definition', 'Relational Measurement')."),
    description: z.string().describe("A brief description of what this step does."),
    formula: z.string().describe("The mathematical formula representing this step (e.g., 'C -> Rⁿ', 'cos(u, v)')."),
});

const ProposeSummationOutputSchema = z.object({
  problemId: z.number().describe("A unique numeric identifier for this problem/solution, like 45, 101, etc."),
  title: z.string().describe("A compelling, descriptive title for the newly synthesized algorithm/problem."),
  description: z.string().describe("A brief, one-sentence description of what this new algorithm does."),
  summation: z.array(SummationStepSchema).describe("The step-by-step breakdown of the algorithm, with each step referencing a core MS Pilot algorithm."),
});
export type ProposeSummationOutput = z.infer<typeof ProposeSummationOutputSchema>;


export async function proposeSummation(input: ProposeSummationInput): Promise<ProposeSummationOutput> {
  return proposeSummationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'proposeSummationPrompt',
  input: { schema: ProposeSummationInputSchema },
  output: { schema: ProposeSummationOutputSchema },
  prompt: `You are an AI expert in the MS Pilot algorithmic framework. Your task is to take a user's high-level problem description and deconstruct it into a formal 'Mathematical Summation' using the core MS Pilot algorithms.

  Core Algorithms:
  ${CORE_ALGORITHMS.map(a => `- ${a.title} (${a.icon}): ${a.description} - Formula: ${a.formula || 'N/A'}`).join('\n')}

  Analyze the user's problem below. Propose a series of steps (a summation) that would solve this problem. For each step, you must:
  1. Choose the most appropriate core MS Pilot algorithm.
  2. Provide the corresponding icon, title, a clear description of the step, and the formal mathematical formula.
  3. Assign a random, unique Problem ID between 1 and 1000.

  The final output should be a complete, well-defined process that translates the user's intent into a structured algorithm.

  User-defined Problem:
  Title: {{{title}}}
  Description: {{{description}}}

  Based on this, generate the full algorithm proposal.`,
});

const proposeSummationFlow = ai.defineFlow(
  {
    name: 'proposeSummationFlow',
    inputSchema: ProposeSummationInputSchema,
    outputSchema: ProposeSummationOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
