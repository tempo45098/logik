'use server';
/**
 * @fileOverview Generates a fresh, relevant tagline for LogikSutra AI every quarter using AI.
 *
 * - generateTagline - A function that handles the tagline generation process.
 * - GenerateTaglineInput - The input type for the generateTagline function.
 * - GenerateTaglineOutput - The return type for the generateTagline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetMarketTrendsOutputSchema = z.object({
  trends: z.string().describe('The current market trends in technology.'),
});

const GetCurrentDateOutputSchema = z.object({
  date: z.string().describe('The current date.'),
});

const GenerateTaglineInputSchema = z.object({
  companyName: z.string().describe('The name of the company.'),
});

export type GenerateTaglineInput = z.infer<typeof GenerateTaglineInputSchema>;

const GenerateTaglineOutputSchema = z.object({
  tagline: z.string().describe('The generated tagline for the company.'),
});

export type GenerateTaglineOutput = z.infer<typeof GenerateTaglineOutputSchema>;

const getMarketTrends = ai.defineTool(
  {
    name: 'getMarketTrends',
    description: 'Returns the current market trends in technology.',
    inputSchema: z.object({}),
    outputSchema: GetMarketTrendsOutputSchema,
  },
  async () => {
    // Mock implementation to return market trends.
    const trends = 'AI-driven solutions, cloud computing, and cybersecurity are the leading market trends.';
    return {trends};
  }
);

const getCurrentDate = ai.defineTool(
  {
    name: 'getCurrentDate',
    description: 'Returns the current date.',
    inputSchema: z.object({}),
    outputSchema: GetCurrentDateOutputSchema,
  },
  async () => {
    const date = new Date().toLocaleDateString();
    return {date};
  }
);

export async function generateTagline(input: GenerateTaglineInput): Promise<GenerateTaglineOutput> {
  return generateTaglineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTaglinePrompt',
  input: {schema: GenerateTaglineInputSchema},
  output: {schema: GenerateTaglineOutputSchema},
  tools: [getMarketTrends, getCurrentDate],
  prompt: `You are an expert marketing strategist.
  Your task is to generate a fresh and relevant tagline for a company.

  Company Name: {{companyName}}

  Instructions: Use the available tools to get the current market trends and the current date.
  Then, create a tagline that is concise, memorable, and reflects the company's mission and the current market trends.

  Current Market Trends: {{tool_results.getMarketTrends.trends}}
  Current Date: {{tool_results.getCurrentDate.date}}
  `,
});

const generateTaglineFlow = ai.defineFlow(
  {
    name: 'generateTaglineFlow',
    inputSchema: GenerateTaglineInputSchema,
    outputSchema: GenerateTaglineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
