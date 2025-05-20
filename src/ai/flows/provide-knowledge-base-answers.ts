'use server';

/**
 * @fileOverview An AI agent that answers manufacturing management and employee position questions using a knowledge base.
 *
 * - provideKnowledgeBaseAnswers - A function that handles answering questions using the knowledge base.
 * - ProvideKnowledgeBaseAnswersInput - The input type for the provideKnowledgeBaseAnswers function.
 * - ProvideKnowledgeBaseAnswersOutput - The return type for the provideKnowledgeBaseAnswers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideKnowledgeBaseAnswersInputSchema = z.object({
  question: z.string().describe('The question to be answered.'),
});
export type ProvideKnowledgeBaseAnswersInput = z.infer<typeof ProvideKnowledgeBaseAnswersInputSchema>;

const ProvideKnowledgeBaseAnswersOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type ProvideKnowledgeBaseAnswersOutput = z.infer<typeof ProvideKnowledgeBaseAnswersOutputSchema>;

export async function provideKnowledgeBaseAnswers(input: ProvideKnowledgeBaseAnswersInput): Promise<ProvideKnowledgeBaseAnswersOutput> {
  return provideKnowledgeBaseAnswersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideKnowledgeBaseAnswersPrompt',
  input: {schema: ProvideKnowledgeBaseAnswersInputSchema},
  output: {schema: ProvideKnowledgeBaseAnswersOutputSchema},
  prompt: `You are an AI assistant with a comprehensive knowledge base of manufacturing management and employee positions. Use your knowledge to answer the following question:\n\nQuestion: {{{question}}}`,
});

const provideKnowledgeBaseAnswersFlow = ai.defineFlow(
  {
    name: 'provideKnowledgeBaseAnswersFlow',
    inputSchema: ProvideKnowledgeBaseAnswersInputSchema,
    outputSchema: ProvideKnowledgeBaseAnswersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
