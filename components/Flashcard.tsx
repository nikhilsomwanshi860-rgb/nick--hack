"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface FlashcardProps {
  front: string;
  back: string;
}

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="perspective-1000 w-full max-w-xl h-[400px] cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-all duration-500 preserve-3d ${isFlipped ? "rotate-y-180" : ""}`}>
        {/* Front */}
        <Card className="absolute inset-0 backface-hidden flex items-center justify-center p-8 bg-card border-2 shadow-sm">
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-2xl font-medium text-center">{front}</p>
            <p className="text-sm text-muted-foreground mt-4 italic">Tap to flip</p>
          </CardContent>
        </Card>

        {/* Back */}
        <Card className="absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center p-8 bg-primary/5 border-2 border-primary/20 shadow-sm">
          <CardContent>
            <p className="text-xl text-center leading-relaxed font-serif">{back}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
