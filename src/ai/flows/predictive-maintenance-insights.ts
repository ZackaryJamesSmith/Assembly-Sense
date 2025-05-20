// src/ai/flows/predictive-maintenance-insights.ts
'use server';
/**
 * @fileOverview Predictive maintenance AI agent.
 *
 * - getPredictiveMaintenanceInsights - A function that handles the predictive maintenance process.
 * - PredictiveMaintenanceInput - The input type for the getPredictiveMaintenanceInsights function.
 * - PredictiveMaintenanceOutput - The return type for the getPredictiveMaintenanceInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictiveMaintenanceInputSchema = z.object({
  equipmentData: z
    .string()
    .describe('Equipment data including sensor readings, maintenance history, and operational parameters.'),
});
export type PredictiveMaintenanceInput = z.infer<typeof PredictiveMaintenanceInputSchema>;

const PredictiveMaintenanceOutputSchema = z.object({
  potentialFailures: z
    .string()
    .describe('A description of potential equipment failures that are predicted.'),
  causes: z
    .string()
    .describe('The causes of the potential failures based on the equipment data.'),
  recommendations: z
    .string()
    .describe('Recommendations for addressing the potential failures and preventing downtime.'),
});
export type PredictiveMaintenanceOutput = z.infer<typeof PredictiveMaintenanceOutputSchema>;

export async function getPredictiveMaintenanceInsights(input: PredictiveMaintenanceInput): Promise<PredictiveMaintenanceOutput> {
  return predictiveMaintenanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictiveMaintenancePrompt',
  input: {schema: PredictiveMaintenanceInputSchema},
  output: {schema: PredictiveMaintenanceOutputSchema},
  prompt: `You are an expert in predictive maintenance for factory equipment.

  Analyze the provided equipment data to identify potential failures, their causes, and provide recommendations to address the issues and prevent downtime.

  Equipment Data:
  {{equipmentData}}
  `,
});

const predictiveMaintenanceFlow = ai.defineFlow(
  {
    name: 'predictiveMaintenanceFlow',
    inputSchema: PredictiveMaintenanceInputSchema,
    outputSchema: PredictiveMaintenanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
