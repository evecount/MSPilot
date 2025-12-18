
'use server';

/**
 * @fileOverview A flow that uses generative AI to apply symbolic logic to a problem.
 *
 * - logicalReasoning - A function that applies a set of rules to a context to reach a conclusion.
 * - LogicalReasoningInput - The input type for the logicalReasoning function.
 * - LogicalReasoningOutput - The return type for the logicalReasoning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LogicalReasoningInputSchema = z.object({
  context: z.string().describe('The current situation or context to be analyzed.'),
  rules: z.array(z.string()).describe('A list of rules in the format "IF [condition] THEN [action/consequence]".'),
});
export type LogicalReasoningInput = z.infer<typeof LogicalReasoningInputSchema>;

const LogicalReasoningOutputSchema = z.object({
  appliedRule: z.string().optional().describe('The specific rule that was triggered by the context.'),
  conclusion: z.string().describe('The logical conclusion or outcome reached by applying the rules to the context.'),
  reasoning: z.string().describe('A step-by-step explanation of how the conclusion was reached.'),
});
export type LogicalReasoningOutput = z.infer<typeof LogicalReasoningOutputSchema>;

export async function logicalReasoning(input: LogicalReasoningInput): Promise<LogicalReasoningOutput> {
  return logicalReasoningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'logicalReasoningPrompt',
  input: {schema: LogicalReasoningInputSchema},
  output: {schema: LogicalReasoningOutputSchema},
  prompt: `You are an AI that functions as a symbolic logic engine. Your task is to apply a given set of rules to a specific context and determine the logical outcome.

You must follow these steps:
1. Analyze the provided Context.
2. Evaluate it against each of the Rules.
3. If a rule's "IF" condition is met by the context, identify that as the 'appliedRule'.
4. State the "THEN" part of the applied rule as the 'conclusion'.
5. Provide a clear, step-by-step 'reasoning' for how you arrived at the conclusion.
6. If no rules apply, state that as the conclusion.

Context:
"{{{context}}}"

Rules:
{{#each rules}}
- {{{this}}}
{{/each}}
`,
});

const logicalReasoningFlow = ai.defineFlow(
  {
    name: 'logicalReasoningFlow',
    inputSchema: LogicalReasoningInputSchema,
    outputSchema: LogicalReasoningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
