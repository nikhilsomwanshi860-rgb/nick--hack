"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, BookOpen, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QuizQuestion } from "@/components/QuizQuestion";
import { Skeleton } from "@/components/ui/skeleton";
import type { QuizQuestion as QuizQuestionType } from "@/lib/ai";

const FALLBACK: QuizQuestionType[] = [
  {
    question: "What is the primary function of DNA in a cell?",
    options: ["A. Energy storage", "B. Information storage", "C. Structural support", "D. Enzyme catalyst"],
    correctIndex: 1,
    explanation: "DNA stores genetic information used to build and run the cell.",
  },
  {
    question: "Which organelle is known as the powerhouse of the cell?",
    options: ["A. Nucleus", "B. Ribosome", "C. Mitochondria", "D. Golgi apparatus"],
    correctIndex: 2,
    explanation: "Mitochondria produce ATP through cellular respiration.",
  },
];

function QuizContent() {
  const searchParams = useSearchParams();
  const raw = searchParams.get("data");
  const questions: QuizQuestionType[] = raw
    ? (JSON.parse(decodeURIComponent(raw)) as QuizQuestionType[])
    : FALLBACK;

  const [current, setCurrent] = useState(0);
  const [selections, setSelections] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const total = questions.length;
  const progress = ((current + 1) / total) * 100;
  const currentQ = questions[current];
  const selectedIdx = selections[current] ?? null;
  const isRevealed = revealed[current] ?? false;

  const handleSelect = (index: number) => {
    if (isRevealed) return;
    setSelections({ ...selections, [current]: index });
    setRevealed({ ...revealed, [current]: true });
  };

  const resultsData = encodeURIComponent(JSON.stringify({ questions, selections }));

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12">
      {/* Top Header */}
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between mb-12 gap-6">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Home className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1 space-y-2">
          <div className="flex justify-between text-sm font-medium px-1">
            <span>Question {current + 1} of {total}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3 rounded-full" />
        </div>
        <Link href="/flashcard">
          <Button variant="outline" className="rounded-full gap-2 hidden sm:flex">
            <BookOpen className="w-4 h-4" />
            Switch Flash
          </Button>
        </Link>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center py-12 gap-8">
        <QuizQuestion
          question={currentQ.question}
          options={currentQ.options}
          selectedIndex={selectedIdx}
          correctIndex={isRevealed ? currentQ.correctIndex : null}
          onSelect={handleSelect}
        />
        {isRevealed && currentQ.explanation && (
          <div className="w-full max-w-2xl mx-auto p-5 rounded-2xl bg-primary/5 border border-primary/20 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Explanation: </span>
            {currentQ.explanation}
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="max-w-2xl w-full mx-auto flex justify-between pt-12">
        <Button
          variant="ghost"
          size="lg"
          className="rounded-full gap-2"
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </Button>

        {current === total - 1 ? (
          <Link href={`/results?data=${resultsData}`}>
            <Button size="lg" className="rounded-full px-8">
              Finish Quiz
            </Button>
          </Link>
        ) : (
          <Button
            variant="ghost"
            size="lg"
            className="rounded-full gap-2"
            onClick={() => setCurrent(current + 1)}
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </Button>
        )}
      </div>
    </div>
  );
}

function QuizSkeleton() {
  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12">
      <div className="max-w-4xl w-full mx-auto flex items-center gap-6 mb-12">
        <Skeleton className="w-10 h-10 rounded-full" />
        <Skeleton className="flex-1 h-3 rounded-full" />
        <Skeleton className="w-32 h-10 rounded-full hidden sm:block" />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center gap-8 py-12">
        <Skeleton className="w-full max-w-2xl h-20 rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-20 rounded-2xl" />)}
        </div>
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<QuizSkeleton />}>
      <QuizContent />
    </Suspense>
  );
}
