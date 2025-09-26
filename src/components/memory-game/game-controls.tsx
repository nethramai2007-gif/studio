"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatTime } from "@/lib/game-utils";
import { Play, Timer, ArrowRightLeft, BrainCircuit } from 'lucide-react';

type GameControlsProps = {
  onNewGame: () => void;
  time: number;
  moves: number;
  isGameStarted: boolean;
};

export function GameControls({ onNewGame, time, moves, isGameStarted }: GameControlsProps) {
  return (
    <Card className="w-full max-w-xl mx-auto shadow-lg">
      <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-2xl font-bold font-headline text-primary">
          <BrainCircuit className="w-8 h-8"/>
          Memory Mania
        </div>
        <div className="flex items-center gap-4 text-center">
          <div>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm"><Timer className="w-4 h-4" /> TIME</div>
            <span className="text-lg font-semibold tabular-nums">{formatTime(time)}</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm"><ArrowRightLeft className="w-4 h-4" /> MOVES</div>
            <span className="text-lg font-semibold tabular-nums">{moves}</span>
          </div>
        </div>
        <Button onClick={onNewGame} size="lg" className="w-full sm:w-auto">
          <Play className="mr-2 h-5 w-5" />
          {isGameStarted ? 'New Game' : 'Start Game'}
        </Button>
      </CardContent>
    </Card>
  );
}
