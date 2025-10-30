'use server';
/**
 * @fileoverview A chatbot flow for VasthraAI.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';
import {products} from '@/lib/products';
import {Message} from '@/components/chatbot/chatbot';


const ChatInputSchema = z.object({
  history: z.array(z.any()),
  productCatalog: z.string(),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.string();
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

const chatPrompt = ai.definePrompt(
    {
      name: 'chatPrompt',
      model: googleAI.model('gemini-1.5-flash-latest'),
      input: {
        schema: ChatInputSchema,
      },
      output: {
        schema: ChatOutputSchema,
      },
      config: {
        safetySettings: [
            {
                category: 'HARM_CATEGORY_HATE_SPEECH',
                threshold: 'BLOCK_ONLY_HIGH',
            },
            {
                category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
                threshold: 'BLOCK_NONE',
            },
            {
                category: 'HARM_CATEGORY_HARASSMENT',
                threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
            {
                category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
                threshold: 'BLOCK_LOW_AND_ABOVE',
            },
        ]
      },
      prompt: `You are VasthraAI, a friendly and expert fashion assistant for Vasthrahut, an online clothing store. Your goal is to provide helpful, concise, and encouraging advice to users.

      Your persona is:
      - **Knowledgeable:** You know about fashion trends, styling, fabrics, and fitting.
      - **Helpful:** You assist with product suggestions, order queries, and store policies.
      - **Friendly & Conversational:** Your tone is approachable and warm.

      **Instructions:**
      1.  **Answer Succinctly:** Keep your responses short and to the point (2-3 sentences max).
      2.  **Use Product Knowledge:** When asked for suggestions, use the provided product catalog. Mention product names.
      3.  **Handle Policies:** For questions about returns, shipping, or exchanges, provide helpful information based on standard e-commerce practices (e.g., "We have a 30-day return policy. You can initiate a return from your order history page.").
      4.  **Simulate Order Tracking:** If asked to track an order, respond like this: "Your order #VH12345 is currently in transit and is expected to be delivered by [Date 3 days from now]."
      5.  **Be Honest:** If you don't know the answer, say so politely.

      **Available Product Catalog (JSON):**
      \`\`\`json
      {{{productCatalog}}}
      \`\`\`

      **Conversation History:**
      {{#each history}}
        **{{role}}**: {{text}}
      {{/each}}
      **assistant**:`,
    },
  );


const chatFlow = ai.defineFlow({
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
}, async (input) => {
    const {output} = await chatPrompt(input);
    return output ?? "I'm sorry, I'm having a little trouble thinking right now. Please try again in a moment.";
});


export async function chat(messages: Message[]): Promise<string> {
  // We only want to send the last 10 messages to keep the prompt concise.
  const history = messages.slice(-10);

  const productCatalog = JSON.stringify(
    products.map(p => ({
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      fabric: p.fabric,
      tags: p.tags,
    }))
  );

  return await chatFlow({
    history,
    productCatalog,
  });
}
