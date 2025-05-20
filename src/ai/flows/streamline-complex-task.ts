'use server';

/**
 * @fileOverview Streamlines complex manufacturing-specific business tasks to reduce budget expenses.
 *
 * - streamlineComplexTask - A function that handles the task streamlining process.
 * - StreamlineComplexTaskInput - The input type for the streamlineComplexTask function.
 * - StreamlineComplexTaskOutput - The return type for the streamlineComplexTask function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StreamlineComplexTaskInputSchema = z.object({
  taskDescription: z
    .string()
    .describe('A detailed description of the complex manufacturing task to streamline.'),
  currentProcess: z
    .string()
    .describe('A description of the current process for completing the task.'),
  desiredOutcomes: z
    .string()
    .describe('The desired outcomes of streamlining the task, including specific goals like cost reduction or efficiency improvements.'),
});
export type StreamlineComplexTaskInput = z.infer<typeof StreamlineComplexTaskInputSchema>;

const StreamlineComplexTaskOutputSchema = z.object({
  streamlinedProcess: z
    .string()
    .describe('A detailed description of the streamlined process for completing the task.'),
  costReductionEstimate: z
    .string()
    .describe('An estimate of the cost reduction that can be achieved by implementing the streamlined process.'),
  efficiencyImprovementEstimate: z
    .string()
    .describe('An estimate of the efficiency improvement that can be achieved by implementing the streamlined process.'),
  additionalNotes: z
    .string()
    .describe('Any additional notes or considerations for implementing the streamlined process.'),
});
export type StreamlineComplexTaskOutput = z.infer<typeof StreamlineComplexTaskOutputSchema>;

export async function streamlineComplexTask(
  input: StreamlineComplexTaskInput
): Promise<StreamlineComplexTaskOutput> {
  return streamlineComplexTaskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'streamlineComplexTaskPrompt',
  input: {schema: StreamlineComplexTaskInputSchema},
  output: {schema: StreamlineComplexTaskOutputSchema},
  prompt: `You are an expert in streamlining complex manufacturing business tasks.

  Given the following information about a task, propose a streamlined process to reduce costs and improve efficiency.

  Task Description: {{{taskDescription}}}
  Current Process: {{{currentProcess}}}
  Desired Outcomes: {{{desiredOutcomes}}}

  In your response, provide a detailed description of the streamlined process, an estimate of the cost reduction that can be achieved, an estimate of the efficiency improvement that can be achieved, and any additional notes or considerations for implementing the streamlined process.

  Format your response as a JSON object with the following keys:
  - streamlinedProcess: A detailed description of the streamlined process.
  - costReductionEstimate: An estimate of the cost reduction that can be achieved (e.g., "$10,000 per year").
  - efficiencyImprovementEstimate: An estimate of the efficiency improvement that can be achieved (e.g., "15% increase in throughput").
  - additionalNotes: Any additional notes or considerations for implementation.
  `,
});

const streamlineComplexTaskFlow = ai.defineFlow(
  {
    name: 'streamlineComplexTaskFlow',
    inputSchema: StreamlineComplexTaskInputSchema,
    outputSchema: StreamlineComplexTaskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
