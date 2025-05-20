'use server';

/**
 * @fileOverview Provides tutorial assistance to new users by answering questions about app features in natural language.
 *
 * - provideTutorialAssistance - A function that provides tutorial assistance.
 * - ProvideTutorialAssistanceInput - The input type for the provideTutorialAssistance function.
 * - ProvideTutorialAssistanceOutput - The return type for the provideTutorialAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideTutorialAssistanceInputSchema = z.object({
  question: z
    .string()
    .describe('The question about app features or how to use them.'),
});

export type ProvideTutorialAssistanceInput = z.infer<
  typeof ProvideTutorialAssistanceInputSchema
>;

const ProvideTutorialAssistanceOutputSchema = z.object({
  answer: z
    .string()
    .describe('The answer to the question about app features and usage.'),
});

export type ProvideTutorialAssistanceOutput = z.infer<
  typeof ProvideTutorialAssistanceOutputSchema
>;

export async function provideTutorialAssistance(
  input: ProvideTutorialAssistanceInput
): Promise<ProvideTutorialAssistanceOutput> {
  return provideTutorialAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideTutorialAssistancePrompt',
  input: {schema: ProvideTutorialAssistanceInputSchema},
  output: {schema: ProvideTutorialAssistanceOutputSchema},
  prompt: `You are an AI chatbot designed to help new users understand and use the application.
  Answer the following question about app features and how to use them in a clear and concise manner.

  Question: {{{question}}}`,
});

const provideTutorialAssistanceFlow = ai.defineFlow(
  {
    name: 'provideTutorialAssistanceFlow',
    inputSchema: ProvideTutorialAssistanceInputSchema,
    outputSchema: ProvideTutorialAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
