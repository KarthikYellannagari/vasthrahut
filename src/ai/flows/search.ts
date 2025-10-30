
'use server';

import { ai } from '@/ai/genkit';
import { products } from '@/lib/products';
import { z } from 'genkit';

const SearchInputSchema = z.object({
  query: z.string(),
});
export type SearchInput = z.infer<typeof SearchInputSchema>;

const SearchOutputSchema = z.object({
  productIds: z.array(z.string()).describe("A list of product IDs that best match the user's query."),
});
export type SearchOutput = z.infer<typeof SearchOutputSchema>;

const productSearchPrompt = ai.definePrompt({
  name: 'productSearchPrompt',
  model: 'googleai/gemini-1.5-flash-latest',
  input: {
    schema: z.object({
      query: z.string(),
      productCatalog: z.string(),
    }),
  },
  output: {
    schema: SearchOutputSchema,
  },
  prompt: `You are an intelligent search assistant for an e-commerce clothing store called Vasthrahut. Your task is to help users find products based on their search query.

Analyze the user's query and the provided product catalog. The query might be a direct product name, a category, a style, color, fabric, or a conversational request (e.g., "what to wear for a summer party" or "show me black denim jeans").

Return a list of product IDs that are the most relevant matches. Prioritize exact matches in name, category, and tags.

Return up to 10 relevant product IDs. If no products match, return an empty array.

User Query:
"{{query}}"

Product Catalog (JSON):
\`\`\`json
{{{productCatalog}}}
\`\`\`
`,
});

const searchFlow = ai.defineFlow(
  {
    name: 'searchFlow',
    inputSchema: SearchInputSchema,
    outputSchema: SearchOutputSchema,
  },
  async (input) => {
    const productCatalog = JSON.stringify(
      products.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        category: p.category,
        subcategory: p.subcategory,
        tags: p.tags,
        fabric: p.fabric,
        colors: p.colors,
      }))
    );

    const { output } = await productSearchPrompt({
      query: input.query,
      productCatalog,
    });
    
    return output ?? { productIds: [] };
  }
);

export async function searchProducts(query: string): Promise<SearchOutput> {
  if (!query.trim()) {
    return { productIds: [] };
  }
  return await searchFlow({ query });
}
