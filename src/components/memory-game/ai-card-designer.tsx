"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  suggestCardDesigns,
  type SuggestCardDesignsOutput,
} from '@/ai/flows/ai-card-design-suggestions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import Image from 'next/image';

const formSchema = z.object({
  theme: z.string().min(2, {
    message: "Theme must be at least 2 characters.",
  }),
});

type AiCardDesignerProps = {
  onDecksGenerated: (images: SuggestCardDesignsOutput['cardDesigns']) => void;
  numberOfPairs: number;
};

export function AiCardDesigner({ onDecksGenerated, numberOfPairs }: AiCardDesignerProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedDesigns, setGeneratedDesigns] = useState<SuggestCardDesignsOutput['cardDesigns'] | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      theme: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedDesigns(null);
    try {
      const result = await suggestCardDesigns({
        theme: values.theme,
        numberOfCards: numberOfPairs,
      });
      if (result && result.cardDesigns.length > 0) {
        setGeneratedDesigns(result.cardDesigns);
      } else {
        throw new Error("AI could not generate card designs. Please try a different theme.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  function handleUseCards() {
    if (generatedDesigns) {
      onDecksGenerated(generatedDesigns);
      toast({
        title: "New Deck Created!",
        description: "A new game has started with your AI-generated cards.",
      });
    }
  }

  return (
    <Card className="w-full max-w-xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          AI Card Design Tool
        </CardTitle>
        <CardDescription>
          Let AI create a unique set of cards for you! Enter a theme to get started.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-end gap-2 mb-4">
            <FormField
              control={form.control}
              name="theme"
              render={({ field }) => (
                <FormItem className="flex-grow w-full">
                  <FormLabel>Card Theme</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'Jungle Animals', 'Space', 'Desserts'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Cards'
              )}
            </Button>
          </form>
        </Form>
        {generatedDesigns && (
          <div className="mt-4 animate-in fade-in duration-500">
             <h3 className="text-lg font-semibold mb-2 text-center">Generated Designs:</h3>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-4 p-2 bg-muted rounded-md">
              {generatedDesigns.map((design, index) => (
                <div key={index} className="aspect-square relative rounded-md overflow-hidden border shadow-sm">
                   <Image src={design.url} alt={design.description} fill className="object-cover"/>
                </div>
              ))}
            </div>
            <Button onClick={handleUseCards} className="w-full" size="lg">Use These Cards & Play</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
