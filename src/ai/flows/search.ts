
'use server';
/**
 * @fileoverview A semantic product search flow for VasthraAI.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { products } from '@/lib/products';
import { googleAI } from '@genkit-ai/google-genai';

const ProductSearchInputSchema = z.object({
  query: z.string().describe("The user's search query for a product."),
  productCatalog: z.string().describe('A JSON string of available products to search from.'),
});
export type ProductSearchInput = z.infer<typeof ProductSearchInputSchema>;

const ProductSearchOutputSchema = z.object({
  productIds: z.array(z.string()).describe("An array of product IDs that best match the user's query."),
});
export type ProductSearchOutput = z.infer<typeof ProductSearchOutputSchema>;

const productSearchPrompt = ai.definePrompt(
  {
    name: 'productSearchPrompt',
    model: googleAI.model('gemini-1.5-flash'),
    input: {
      schema: ProductSearchInputSchema,
    },
    output: {
      schema: ProductSearchOutputSchema,
    },
    config: {
        temperature: 0.1,
    },
    prompt: `You are a semantic search engine for Vasthrahut, an online clothing store. Your task is to find the most relevant products based on a user's query.

    Analyze the user's query: "{{query}}"

    Search through the following product catalog and return a list of up to 10 product IDs that are the best match. Consider product names, descriptions, categories, tags, colors, and fabric. Prioritize relevance.

    If the query is very specific (e.g., "red silk saree"), return only exact matches. If it is broader (e.g., "summer party wear for men"), return items that fit the description.

    Return ONLY a JSON object with the 'productIds' field.

    **Available Product Catalog (JSON):**
    \`\`\`json
    {{{productCatalog}}}
    \`\`\`
    `,
  },
);

const productSearchFlow = ai.defineFlow({
  name: 'productSearchFlow',
  inputSchema: ProductSearchInputSchema,
  outputSchema: ProductSearchOutputSchema,
}, async (input) => {
    const { output } = await productSearchPrompt(input);
    if (!output) {
      return { productIds: [] };
    }
    return output;
});

export async function searchProducts(query: string): Promise<ProductSearchOutput> {
  const productCatalog = JSON.stringify(
    products.map(p => ({
      id: p.id,
      name: p.name,
      description: p.description,
      category: p.category,
      tags: p.tags,
      colors: p.colors,
      fabric: p.fabric,
    }))
  );

  return await productSearchFlow({
    query,
    productCatalog,
  });
}
