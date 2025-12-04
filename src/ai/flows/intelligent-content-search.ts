'use server';

/**
 * @fileOverview Implements the Intelligent Content Search flow.
 *
 * - intelligentContentSearch - A function that allows users to ask questions about college-specific documentation and receive AI-generated answers.
 * - IntelligentContentSearchInput - The input type for the intelligentContentSearch function.
 * - IntelligentContentSearchOutput - The return type for the intelligentContentSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentContentSearchInputSchema = z.object({
  query: z.string().describe('The question about the college documentation.'),
  collegeData: z.string().describe('College-specific documentation to use for answering the question.'),
});
export type IntelligentContentSearchInput = z.infer<
  typeof IntelligentContentSearchInputSchema
>;

const IntelligentContentSearchOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the question.'),
});
export type IntelligentContentSearchOutput = z.infer<
  typeof IntelligentContentSearchOutputSchema
>;

export async function intelligentContentSearch(
  input: IntelligentContentSearchInput
): Promise<IntelligentContentSearchOutput> {
  return intelligentContentSearchFlow(input);
}

const intelligentContentSearchPrompt = ai.definePrompt({
  name: 'intelligentContentSearchPrompt',
  input: {schema: IntelligentContentSearchInputSchema},
  output: {schema: IntelligentContentSearchOutputSchema},
  prompt: `You are an AI assistant providing answers based on college-specific documentation.

  Use the following college data to answer the question:
  {{collegeData}}

  Question: {{query}}
  Answer: `,
});

const intelligentContentSearchFlow = ai.defineFlow(
  {
    name: 'intelligentContentSearchFlow',
    inputSchema: IntelligentContentSearchInputSchema,
    outputSchema: IntelligentContentSearchOutputSchema,
  },
  async input => {
    const {output} = await intelligentContentSearchPrompt(input);
    return output!;
  }
);
