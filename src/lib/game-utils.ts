import type { CardData } from '@/lib/types';
import type { LucideIcon } from 'lucide-react';
import { defaultIcons } from '@/lib/icons';

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function createIconDeck(icons: LucideIcon[]): CardData[] {
  const cards: Omit<CardData, 'id' | 'isFlipped' | 'isMatched'>[] = icons.flatMap((Icon, index) => {
    const pairId = `icon-${index}`;
    return [
      { pairId, content: Icon, contentType: 'icon' },
      { pairId, content: Icon, contentType: 'icon' },
    ];
  });

  return shuffleArray(cards).map((card, index) => ({ ...card, id: index, isFlipped: false, isMatched: false }));
}

export function createImageDeck(images: { url: string; description: string }[]): CardData[] {
  const cards: Omit<CardData, 'id' | 'isFlipped' | 'isMatched'>[] = images.flatMap((image, index) => {
    const pairId = `image-${index}`;
    return [
      { pairId, content: image.url, contentType: 'image' },
      { pairId, content: image.url, contentType: 'image' },
    ];
  });
  
  return shuffleArray(cards).map((card, index) => ({ ...card, id: index, isFlipped: false, isMatched: false }));
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export const defaultDeck = createIconDeck(defaultIcons);
