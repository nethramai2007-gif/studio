"use client";

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { CardData } from "@/lib/types";
import { BrainCircuit } from 'lucide-react';

type GameCardProps = {
  card: CardData;
  onClick: () => void;
  isFlipping: boolean;
};

export function GameCard({ card, onClick, isFlipping }: GameCardProps) {
  const { contentType, content, isFlipped, isMatched } = card;

  const CardIcon = contentType === 'icon' && typeof content !== 'string' ? content : null;

  return (
    <div
      className={cn(
        "aspect-square rounded-lg perspective-1000",
        isFlipping ? "pointer-events-none" : "cursor-pointer"
      )}
      onClick={onClick}
      role="button"
      aria-label="Game card"
      aria-hidden={isMatched}
    >
      <Card
        className={cn(
          "relative w-full h-full transition-transform duration-500 transform-style-preserve-3d shadow-md",
          isFlipped && "rotate-y-180",
          isMatched && "border-accent ring-2 ring-accent opacity-70"
        )}
      >
        <CardContent className="absolute w-full h-full backface-hidden flex items-center justify-center p-2 bg-primary/80 hover:bg-primary transition-colors rounded-lg">
          <BrainCircuit className="w-1/2 h-1/2 text-primary-foreground/50" />
        </CardContent>
        
        <CardContent className="absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center p-2 bg-card rounded-lg">
          {contentType === 'icon' && CardIcon && (
            <CardIcon className="w-3/4 h-3/4 text-primary" />
          )}
          {contentType === 'image' && typeof content === 'string' && (
            <Image
              src={content}
              alt="AI generated card image"
              fill
              className="object-cover rounded-md p-1"
              sizes="(max-width: 768px) 20vw, 10vw"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
