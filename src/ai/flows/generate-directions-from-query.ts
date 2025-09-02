// This file is machine-generated - edit with caution!
'use server';
/**
 * @fileOverview An AI agent that generates step-by-step directions from a natural language query.
 *
 * - generateDirectionsFromQuery - A function that handles the generation of directions from a query.
 * - GenerateDirectionsFromQueryInput - The input type for the generateDirectionsFromQuery function.
 * - GenerateDirectionsFromQueryOutput - The return type for the generateDirectionsFromQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDirectionsFromQueryInputSchema = z.object({
  query: z.string().describe('The natural language query for directions.'),
});
export type GenerateDirectionsFromQueryInput = z.infer<typeof GenerateDirectionsFromQueryInputSchema>;

const GenerateDirectionsFromQueryOutputSchema = z.object({
  directions: z.string().describe('The step-by-step directions.'),
  googleMapsLink: z.string().describe('The Google Maps link for the route.'),
});
export type GenerateDirectionsFromQueryOutput = z.infer<typeof GenerateDirectionsFromQueryOutputSchema>;

export async function generateDirectionsFromQuery(input: GenerateDirectionsFromQueryInput): Promise<GenerateDirectionsFromQueryOutput> {
  return generateDirectionsFromQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDirectionsFromQueryPrompt',
  input: {schema: GenerateDirectionsFromQueryInputSchema},
  output: {schema: GenerateDirectionsFromQueryOutputSchema},
  prompt: `You are a navigation expert at Vivekananda Global University.

  Given the following query, generate step-by-step directions and a Google Maps link for the route.

  Query: {{{query}}}

  Directions:
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const generateDirectionsFromQueryFlow = ai.defineFlow(
  {
    name: 'generateDirectionsFromQueryFlow',
    inputSchema: GenerateDirectionsFromQueryInputSchema,
    outputSchema: GenerateDirectionsFromQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
