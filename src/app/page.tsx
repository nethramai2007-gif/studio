"use client";

import { useState, useEffect, useCallback } from 'react';
import { GameBoard } from '@/components/memory-game/game-board';
import { GameControls } from '@/components/memory-game/game-controls';
import { WinDialog } from '@/components/memory-game/win-dialog';
import { AiCardDesigner } from '@/components/memory-game/ai-card-designer';
import { createIconDeck, createImageDeck, defaultDeck } from '@/lib/game-utils';
import { defaultIcons } from '@/lib/icons';
import type { CardData } from '@/lib/types';
import type { SuggestCardDesignsOutput } from '@/ai/flows/ai-card-design-suggestions';

const NUM_PAIRS = 8;
const FLIP_DELAY_MS = 750;

export default function Home() {
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const initializeGame = useCallback((deck: CardData[]) => {
    setCards(deck);
    setFlippedCards([]);
    setMoves(0);
    setTime(0);
    setIsGameWon(false);
    setIsChecking(false);
  }, []);
  
  const startNewGame = useCallback((deck?: CardData[]) => {
    const newDeck = deck || createIconDeck(defaultIcons);
    initializeGame(newDeck);
    setIsGameActive(true);
  }, [initializeGame]);

  useEffect(() => {
    // Initial setup on mount
    initializeGame(defaultDeck);
  }, [initializeGame]);


  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isGameActive && !isGameWon) {
      timer = setInterval(() => setTime(t => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isGameActive, isGameWon]);
  
  useEffect(() => {
    const allMatched = cards.length > 0 && cards.every(c => c.isMatched);
    if (allMatched) {
      setIsGameWon(true);
      setIsGameActive(false);
    }
  }, [cards]);

  useEffect(() => {
    if (flippedCards.length !== 2) return;

    setIsChecking(true);
    setMoves(m => m + 1);
    const [firstId, secondId] = flippedCards;
    const card1 = cards.find(c => c.id === firstId)!;
    const card2 = cards.find(c => c.id === secondId)!;

    if (card1.pairId === card2.pairId) {
      // Match
      setCards(prevCards => prevCards.map(c => 
        c.pairId === card1.pairId ? { ...c, isMatched: true } : c
      ));
      setFlippedCards([]);
      setIsChecking(false);
    } else {
      // No match
      setTimeout(() => {
        setCards(prevCards => prevCards.map(c => 
          (c.id === firstId || c.id === secondId) ? { ...c, isFlipped: false } : c
        ));
        setFlippedCards([]);
        setIsChecking(false);
      }, FLIP_DELAY_MS);
    }

  }, [flippedCards, cards]);

  const handleCardClick = (id: number) => {
    if (!isGameActive || isChecking || flippedCards.length === 2) return;

    const clickedCard = cards.find(c => c.id === id);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;

    setCards(prevCards => prevCards.map(c =>
      c.id === id ? { ...c, isFlipped: true } : c
    ));
    setFlippedCards(prev => [...prev, id]);
  };
  
  const handleUseAiCards = (aiDesigns: SuggestCardDesignsOutput['cardDesigns']) => {
    const newDeck = createImageDeck(aiDesigns);
    startNewGame(newDeck);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-start gap-8 p-4 sm:p-8 md:p-12">
      <GameControls
        onNewGame={() => startNewGame()}
        time={time}
        moves={moves}
        isGameStarted={isGameActive}
      />
      <GameBoard
        cards={cards}
        onCardClick={handleCardClick}
        isFlipping={isChecking}
      />
      <AiCardDesigner onDecksGenerated={handleUseAiCards} numberOfPairs={NUM_PAIRS} />
      <WinDialog
        isOpen={isGameWon}
        moves={moves}
        time={time}
        onPlayAgain={() => startNewGame()}
      />
    </main>
  );
}
