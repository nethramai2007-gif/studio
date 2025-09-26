'use server';
/**
 * @fileOverview This file implements the AI card design suggestion flow.
 *
 * - suggestCardDesigns - A function that suggests card designs based on a theme.
 * - SuggestCardDesignsInput - The input type for the suggestCardDesigns function.
 * - SuggestCardDesignsOutput - The return type for the suggestCardDesigns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCardDesignsInputSchema = z.object({
  theme: z.string().describe('The theme for the card designs (e.g., animals, food, sports).'),
  numberOfCards: z.number().describe('The number of unique card designs to suggest.'),
});
export type SuggestCardDesignsInput = z.infer<typeof SuggestCardDesignsInputSchema>;

const SuggestCardDesignsOutputSchema = z.object({
  cardDesigns: z.array(
    z.object({
      url: z.string().describe('The URL of the generated card image.'),
      description: z.string().describe('A short description of the card design.'),
    })
  ).describe('An array of card design suggestions.'),
});
export type SuggestCardDesignsOutput = z.infer<typeof SuggestCardDesignsOutputSchema>;

export async function suggestCardDesigns(input: SuggestCardDesignsInput): Promise<SuggestCardDesignsOutput> {
  return suggestCardDesignsFlow(input);
}

const cardDesignPrompt = ai.definePrompt({
  name: 'cardDesignPrompt',
  input: {schema: SuggestCardDesignsInputSchema},
  output: {schema: SuggestCardDesignsOutputSchema},
  prompt: `You are an AI that suggests card designs for a memory match game.

The user will provide a theme and the number of unique card designs needed.
Your task is to generate image prompts and descriptions for each card, making sure they align well with the overall theme. 

Theme: {{{theme}}}
Number of Cards: {{{numberOfCards}}}

Here's how you should generate card suggestions. Respond in JSON format.

{
  "cardDesigns": [
    {
      "url": "",
      "description": ""
    }
  ]
}

Each object in the cardDesigns array should contain the url for the image, and a short description of the card design.

Output:`, 
});

const suggestCardDesignsFlow = ai.defineFlow(
  {
    name: 'suggestCardDesignsFlow',
    inputSchema: SuggestCardDesignsInputSchema,
    outputSchema: SuggestCardDesignsOutputSchema,
  },
  async input => {
    const numberOfCards = input.numberOfCards;
    const cardDesigns = [];

    for (let i = 0; i < numberOfCards; i++) {
      const {media} = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `Generate an image of a ${input.theme} card design for a memory game. The card should have a simple, recognizable icon.`, 
      });

      if (media) {
        cardDesigns.push({
          url: media.url,
          description: `A ${input.theme}-themed card design.`,
        });
      }
    }

    return {cardDesigns: cardDesigns};
  }
);
