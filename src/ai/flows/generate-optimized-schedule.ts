'use server';

/**
 * @fileOverview AI-powered tool for generating optimized production schedules.
 *
 * - generateOptimizedSchedule - A function that handles the schedule generation process.
 * - GenerateOptimizedScheduleInput - The input type for the generateOptimizedSchedule function.
 * - GenerateOptimizedScheduleOutput - The return type for the generateOptimizedSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOptimizedScheduleInputSchema = z.object({
  realTimeData: z
    .string()
    .describe('Real-time production data, including machine status, current output, and error rates.'),
  demandForecasts: z
    .string()
    .describe('Demand forecasts for the next week, including product types and quantities.'),
  resourceAvailability: z
    .string()
    .describe('Information about available resources, including labor, materials, and machine capacity.'),
  constraints: z
    .string()
    .optional()
    .describe('Any constraints on the schedule, such as machine maintenance or labor shortages.'),
});
export type GenerateOptimizedScheduleInput = z.infer<
  typeof GenerateOptimizedScheduleInputSchema
>;

const GenerateOptimizedScheduleOutputSchema = z.object({
  schedule: z.string().describe('The optimized production schedule in a readable format.'),
  summary: z.string().describe('A summary of the schedule, including total output and efficiency.'),
  potentialIssues: z
    .string()
    .optional()
    .describe('Any potential issues with the schedule, such as resource conflicts.'),
});
export type GenerateOptimizedScheduleOutput = z.infer<
  typeof GenerateOptimizedScheduleOutputSchema
>;

export async function generateOptimizedSchedule(
  input: GenerateOptimizedScheduleInput
): Promise<GenerateOptimizedScheduleOutput> {
  return generateOptimizedScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOptimizedSchedulePrompt',
  input: {schema: GenerateOptimizedScheduleInputSchema},
  output: {schema: GenerateOptimizedScheduleOutputSchema},
  prompt: `You are an expert production planner. Based on the real-time data, demand forecasts, resource availability, and any constraints, generate an optimized production schedule. Provide the schedule in a readable format, along with a summary and any potential issues.

Real-time Data: {{{realTimeData}}}
Demand Forecasts: {{{demandForecasts}}}
Resource Availability: {{{resourceAvailability}}}
Constraints: {{{constraints}}}

Schedule:`,
});

const generateOptimizedScheduleFlow = ai.defineFlow(
  {
    name: 'generateOptimizedScheduleFlow',
    inputSchema: GenerateOptimizedScheduleInputSchema,
    outputSchema: GenerateOptimizedScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
