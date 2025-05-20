// src/ai/flows/complete-common-task.ts
'use server';
/**
 * @fileOverview A flow for completing common manufacturing tasks using specialized automations.
 *
 * - completeCommonTask - A function that orchestrates the completion of common manufacturing tasks.
 * - CompleteCommonTaskInput - The input type for the completeCommonTask function.
 * - CompleteCommonTaskOutput - The return type for the completeCommonTask function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompleteCommonTaskInputSchema = z.object({
  taskDescription: z.string().describe('A description of the common manufacturing task to complete.'),
  additionalContext: z.string().optional().describe('Any additional context or information relevant to the task.'),
});
export type CompleteCommonTaskInput = z.infer<typeof CompleteCommonTaskInputSchema>;

const CompleteCommonTaskOutputSchema = z.object({
  completionReport: z.string().describe('A detailed report of the completed task, including steps taken and results.'),
  efficiencyImprovements: z.string().optional().describe('Suggestions for improving efficiency in similar tasks in the future.'),
});
export type CompleteCommonTaskOutput = z.infer<typeof CompleteCommonTaskOutputSchema>;

export async function completeCommonTask(input: CompleteCommonTaskInput): Promise<CompleteCommonTaskOutput> {
  return completeCommonTaskFlow(input);
}

const completeCommonTaskPrompt = ai.definePrompt({
  name: 'completeCommonTaskPrompt',
  input: {schema: CompleteCommonTaskInputSchema},
  output: {schema: CompleteCommonTaskOutputSchema},
  prompt: `You are an AI assistant specialized in automating common manufacturing tasks. Based on the task description and any additional context provided, generate a detailed report of the completed task, including the steps taken and the results achieved. Also, suggest ways to improve efficiency for similar tasks in the future.

Task Description: {{{taskDescription}}}
Additional Context: {{{additionalContext}}}

Completion Report:
Efficiency Improvements:`,
});

const completeCommonTaskFlow = ai.defineFlow(
  {
    name: 'completeCommonTaskFlow',
    inputSchema: CompleteCommonTaskInputSchema,
    outputSchema: CompleteCommonTaskOutputSchema,
  },
  async input => {
    const {output} = await completeCommonTaskPrompt(input);
    return output!;
  }
);
