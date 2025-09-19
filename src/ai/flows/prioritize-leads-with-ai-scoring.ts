// Prioritize leads based on segment or message context using an LLM to identify high-quality prospects.

'use server';

/**
 * @fileOverview This file contains the lead prioritization flow using AI.
 *
 * - prioritizeLead - Function to prioritize a lead based on segment or message context.
 * - PrioritizeLeadInput - The input type for the prioritizeLead function.
 * - PrioritizeLeadOutput - The return type for the prioritizeLead function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeLeadInputSchema = z.object({
  segment: z
    .enum(['padaria', 'supermercado', 'buffet/eventos', 'refeitorio', 'outro'])
    .optional()
    .describe('The segment of the lead.'),
  message: z.string().optional().describe('The initial message from the lead.'),
});

export type PrioritizeLeadInput = z.infer<typeof PrioritizeLeadInputSchema>;

const PrioritizeLeadOutputSchema = z.object({
  priorityScore: z
    .number()
    .describe(
      'A score indicating the priority of the lead (e.g., 1-10, higher is better).'
    ),
  reason: z
    .string()
    .describe('The reason for the assigned priority score.'),
  isQualified: z
    .boolean()
    .describe(
      'A boolean indicating whether the lead is qualified (true) or not (false).'
    ),
});

export type PrioritizeLeadOutput = z.infer<typeof PrioritizeLeadOutputSchema>;

export async function prioritizeLead(
  input: PrioritizeLeadInput
): Promise<PrioritizeLeadOutput> {
  return prioritizeLeadFlow(input);
}

const prioritizeLeadPrompt = ai.definePrompt({
  name: 'prioritizeLeadPrompt',
  input: {schema: PrioritizeLeadInputSchema},
  output: {schema: PrioritizeLeadOutputSchema},
  prompt: `You are an AI assistant that helps sales representatives prioritize incoming leads.

You will receive a lead with a segment (padaria, supermercado, buffet/eventos, refeitorio, outro) and/or an initial message.

Based on the segment and/or message, you will determine a priority score (1-10, higher is better), a reason for the score, and whether the lead is qualified or not.

If the segment is provided, prioritize leads in the following order: padaria, supermercado, buffet/eventos, refeitorio, outro. Assign scores accordingly.

If the message is provided, analyze the message to determine the lead's intent. High-intent messages should receive higher scores.

Exclude low-intent requests such as those unrelated to Vitalvo Alimentos' core offers (panificação, confeitaria, molhos, food service).

Segment: {{segment}}
Message: {{{message}}}

Output a JSON object containing the priorityScore, reason, and isQualified fields.`,
});

const prioritizeLeadFlow = ai.defineFlow(
  {
    name: 'prioritizeLeadFlow',
    inputSchema: PrioritizeLeadInputSchema,
    outputSchema: PrioritizeLeadOutputSchema,
  },
  async input => {
    const {output} = await prioritizeLeadPrompt(input);
    return output!;
  }
);
