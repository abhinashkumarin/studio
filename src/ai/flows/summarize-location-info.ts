'use server';
/**
 * @fileOverview A location information summarization AI agent.
 *
 * - summarizeLocationInfo - A function that summarizes location information.
 * - SummarizeLocationInfoInput - The input type for the summarizeLocationInfo function.
 * - SummarizeLocationInfoOutput - The return type for the summarizeLocationInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLocationInfoInputSchema = z.object({
  locationName: z.string().describe('The name of the location to summarize.'),
  department: z.string().describe('The department the location belongs to.'),
  capacity: z.string().describe('The capacity of the location.'),
  equipment: z.string().describe('The equipment available at the location.'),
});
export type SummarizeLocationInfoInput = z.infer<typeof SummarizeLocationInfoInputSchema>;

const SummarizeLocationInfoOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the location information.'),
});
export type SummarizeLocationInfoOutput = z.infer<typeof SummarizeLocationInfoOutputSchema>;

export async function summarizeLocationInfo(input: SummarizeLocationInfoInput): Promise<SummarizeLocationInfoOutput> {
  return summarizeLocationInfoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeLocationInfoPrompt',
  input: {schema: SummarizeLocationInfoInputSchema},
  output: {schema: SummarizeLocationInfoOutputSchema},
  prompt: `You are an AI assistant designed to provide concise summaries of location information within a university campus.

  Summarize the following information about the location: {{{locationName}}}, Department: {{{department}}}, Capacity: {{{capacity}}}, Equipment: {{{equipment}}}`,
});

const summarizeLocationInfoFlow = ai.defineFlow(
  {
    name: 'summarizeLocationInfoFlow',
    inputSchema: SummarizeLocationInfoInputSchema,
    outputSchema: SummarizeLocationInfoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
