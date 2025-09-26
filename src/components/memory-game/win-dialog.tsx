"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { formatTime } from "@/lib/game-utils";
import { PartyPopper } from "lucide-react";

type WinDialogProps = {
  isOpen: boolean;
  moves: number;
  time: number;
  onPlayAgain: () => void;
};

export function WinDialog({ isOpen, moves, time, onPlayAgain }: WinDialogProps) {
  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex justify-center mb-4">
            <PartyPopper className="w-16 h-16 text-accent" />
          </div>
          <AlertDialogTitle className="text-center text-3xl font-headline">
            You Won!
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-lg">
            Congratulations! You found all the matching pairs.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex justify-around my-4">
          <div className="text-center">
            <p className="text-muted-foreground">Moves</p>
            <p className="text-2xl font-bold">{moves}</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground">Time</p>
            <p className="text-2xl font-bold">{formatTime(time)}</p>
          </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogAction asChild>
            <Button onClick={onPlayAgain} className="w-full" size="lg">
              Play Again
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
