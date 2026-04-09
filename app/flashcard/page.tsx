"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Zap, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Flashcard } from "@/components/Flashcard";
import type { Flashcard as FlashcardType } from "@/lib/ai";

const FALLBACK: FlashcardType[] = [
  { front: "What is Mitochondria?", back: "An organelle found in large numbers in most cells, in which the biochemical processes of respiration and energy production occur." },
  { front: "What is Osmosis?", back: "A process by which molecules of a solvent tend to pass through a semipermeable membrane from a less concentrated solution into a more concentrated one." },
  { front: "Define Entropy", back: "A thermodynamic property that measures a system's thermal energy per unit temperature that is unavailable for doing useful work." },
];

function FlashcardContent() {
  const searchParams = useSearchParams();
  const raw = searchParams.get("data");
  const cards: FlashcardType[] = raw
    ? (JSON.parse(decodeURIComponent(raw)) as FlashcardType[])
    : FALLBACK;

  const [current, setCurrent] = useState(0);
  const total = cards.length;

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12">
      {/* Top Header */}
      <div className="max-w-4xl w-full mx-auto flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Home className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex gap-1.5 p-1 bg-secondary rounded-full overflow-x-auto max-w-[260px] md:max-w-none no-scrollbar">
            {cards.map((_, i) => (
              <Button
                key={i}
                variant={current === i ? "default" : "ghost"}
                size="sm"
                className="w-10 h-10 p-0 rounded-full shrink-0"
                onClick={() => setCurrent(i)}
              >
                {i + 1}
              </Button>
            ))}
          </div>
        </div>

        <Link href="/">
          <Button variant="outline" className="rounded-full gap-2 transition-all hover:bg-primary/5">
            <Zap className="w-4 h-4" />
            Switch Quiz
          </Button>
        </Link>
      </div>

      {/* Card display */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <Flashcard
          key={current}
          front={cards[current].front}
          back={cards[current].back}
        />
      </div>

      {/* Bottom Controls */}
      <div className="max-w-xl w-full mx-auto flex justify-between pt-12 items-center">
        <Button
          variant="ghost"
          size="lg"
          className="rounded-xl gap-2 h-14"
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
        >
          <ChevronLeft className="w-6 h-6" />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        <span className="font-medium text-muted-foreground">
          {current + 1} / {total}
        </span>

        <Button
          variant="ghost"
          size="lg"
          className="rounded-xl gap-2 h-14"
          disabled={current === total - 1}
          onClick={() => setCurrent(current + 1)}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}

function FlashcardSkeleton() {
  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12">
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between mb-12 gap-6">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="flex gap-2">
          {[1,2,3,4,5].map(i => <Skeleton key={i} className="w-10 h-10 rounded-full" />)}
        </div>
        <Skeleton className="w-32 h-10 rounded-full hidden sm:block" />
      </div>
      <div className="flex-1 flex items-center justify-center">
        <Skeleton className="w-full max-w-xl h-[400px] rounded-[2rem]" />
      </div>
    </div>
  );
}

export default function FlashcardPage() {
  return (
    <Suspense fallback={<FlashcardSkeleton />}>
      <FlashcardContent />
    </Suspense>
  );
}
