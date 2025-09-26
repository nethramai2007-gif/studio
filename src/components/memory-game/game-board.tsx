"use client";

import type { CardData } from '@/lib/types';
import { GameCard } from './game-card';

type GameBoardProps = {
  cards: CardData[];
  onCardClick: (cardId: number) => void;
  isFlipping: boolean;
};

export function GameBoard({ cards, onCardClick, isFlipping }: GameBoardProps) {
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-5 w-full max-w-xl mx-auto p-4 rounded-lg bg-card/50 shadow-inner border">
      {cards.map((card) => (
        <GameCard
          key={card.id}
          card={card}
          onClick={() => onCardClick(card.id)}
          isFlipping={isFlipping}
        />
      ))}
    </div>
  );
}
