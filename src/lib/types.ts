import type { LucideIcon } from 'lucide-react';

export type CardData = {
  id: number;
  pairId: string;
  content: string | LucideIcon;
  contentType: 'icon' | 'image';
  isFlipped: boolean;
  isMatched: boolean;
};
