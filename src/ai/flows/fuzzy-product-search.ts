'use server';

/**
 * @fileOverview An AI agent to perform fuzzy product search.
 *
 * - fuzzyProductSearch - A function that performs fuzzy search on products.
 * - FuzzyProductSearchInput - The input type for the fuzzyProductSearch function.
 * - FuzzyProductSearchOutput - The return type for the fuzzyProductSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FuzzyProductSearchInputSchema = z.object({
  searchTerm: z.string().describe('The search term to use for finding products, can be a partial article number.'),
});

export type FuzzyProductSearchInput = z.infer<typeof FuzzyProductSearchInputSchema>;

const FuzzyProductSearchOutputSchema = z.object({
  articleNo: z.string().describe('The article number of the found product.'),
  name: z.string().describe('The name of the found product.'),
});

export type FuzzyProductSearchOutput = z.infer<typeof FuzzyProductSearchOutputSchema>;

async function fuzzyProductSearch(input: FuzzyProductSearchInput): Promise<FuzzyProductSearchOutput> {
  return fuzzyProductSearchFlow(input);
}

const findProductByArticleNo = ai.defineTool({
  name: 'findProductByArticleNo',
  description: 'Use this to find a product given its article number.',
  inputSchema: z.object({
    articleNo: z.string().describe('The article number of the product to find.'),
  }),
  outputSchema: z.object({
    articleNo: z.string().describe('The article number of the found product.'),
    name: z.string().describe('The name of the found product.'),
  }),
}, async (input) => {
  // TODO: Implement the actual product finding logic here, e.g. by querying a database
  // For now, return dummy data
  console.log(`Searching for article number: ${input.articleNo}`);
  return {
    articleNo: input.articleNo,
    name: `Product with article number ${input.articleNo}`,
  };
});

const fuzzyProductSearchPrompt = ai.definePrompt({
  name: 'fuzzyProductSearchPrompt',
  tools: [findProductByArticleNo],
  input: {schema: FuzzyProductSearchInputSchema},
  output: {schema: FuzzyProductSearchOutputSchema},
  prompt: `You are a helpful assistant that helps users find products.

  The user is searching for a product but may not know the exact article number.
  Use the provided tool to find the product that the user is looking for.

  Search Term: {{{searchTerm}}}
  `,
});

const fuzzyProductSearchFlow = ai.defineFlow({
  name: 'fuzzyProductSearchFlow',
  inputSchema: FuzzyProductSearchInputSchema,
  outputSchema: FuzzyProductSearchOutputSchema,
}, async (input) => {
  const {output} = await fuzzyProductSearchPrompt(input);
  return output!;
});

export {fuzzyProductSearch, FuzzyProductSearchInput, FuzzyProductSearchOutput};
