'use server';
/**
 * @fileOverview AI-powered product suggestions for the Anupunnu Grocer website.
 *
 * - getSuggestedProducts - A function that provides product suggestions based on the current viewed item and shopping cart.
 * - SuggestedProductsInput - The input type for the getSuggestedProducts function.
 * - SuggestedProductsOutput - The return type for the getSuggestedProducts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestedProductsInputSchema = z.object({
  currentProductId: z.string().describe('The ID of the product currently being viewed.'),
  cartProductIds: z.array(z.string()).describe('An array of product IDs currently in the shopping cart.'),
});
export type SuggestedProductsInput = z.infer<typeof SuggestedProductsInputSchema>;

const SuggestedProductsOutputSchema = z.array(z.string()).describe('An array of suggested product IDs.');
export type SuggestedProductsOutput = z.infer<typeof SuggestedProductsOutputSchema>;

export async function getSuggestedProducts(input: SuggestedProductsInput): Promise<SuggestedProductsOutput> {
  return suggestedProductsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestedProductsPrompt',
  input: {schema: SuggestedProductsInputSchema},
  output: {schema: SuggestedProductsOutputSchema},
  prompt: `You are an AI assistant for the Anupunnu Home Grocery Store. Your task is to suggest alternative or complementary products based on the customer's current product view and shopping cart.\n\nCurrent Product ID: {{{currentProductId}}}\nShopping Cart Product IDs: {{#each cartProductIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\n\nBased on these items, suggest products that the customer might also be interested in.  Only return the product IDs in the form of a JSON array of strings.  Don't explain your reasoning, just return the array.\n\nFor example:\n[ \"rice-1kg\", \"dal-500g\", \"oil-1l\" ]`,
});

const suggestedProductsFlow = ai.defineFlow(
  {
    name: 'suggestedProductsFlow',
    inputSchema: SuggestedProductsInputSchema,
    outputSchema: SuggestedProductsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
