"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Home, CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ScoreCircle } from "@/components/ScoreCircle";
import { Card, CardContent } from "@/components/ui/card";
import type { QuizQuestion } from "@/lib/ai";

type ResultData = {
  questions: QuizQuestion[];
  selections: Record<number, number>;
};

function ResultsContent() {
  const searchParams = useSearchParams();
  const raw = searchParams.get("data");

  let questions: QuizQuestion[] = [];
  let selections: Record<number, number> = {};

  if (raw) {
    try {
      const parsed: ResultData = JSON.parse(decodeURIComponent(raw));
      questions = parsed.questions ?? [];
      selections = parsed.selections ?? {};
    } catch {
      questions = [];
    }
  }

  const total = questions.length || 10;
  const score = questions.filter(
    (q, i) => selections[i] === q.correctIndex
  ).length;

  const getMessage = () => {
    const ratio = score / total;
    if (ratio >= 0.9) return "Excellent work! 🎉";
    if (ratio >= 0.7) return "Great job! Keep it up 👍";
    if (ratio >= 0.5) return "Good effort! A bit more practice.";
    return "Keep studying — you'll get there! 💪";
  };

  return (
    <div className="min-h-screen bg-background p-6 md:p-12 overflow-y-auto">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Top Header */}
        <div className="flex justify-start">
          <Link href="/">
            <Button variant="outline" className="rounded-full gap-2">
              <Home className="w-4 h-4" />
              Home
            </Button>
          </Link>
        </div>

        {/* Score Section */}
        <div className="flex flex-col items-center gap-6 mt-8">
          <h2 className="text-3xl font-bold">Quiz Results</h2>
          <ScoreCircle score={score} total={total} />
          <div className="text-center">
            <p className="text-xl font-semibold">{getMessage()}</p>
            <p className="text-muted-foreground">
              You got {score} out of {total} questions correct.
            </p>
          </div>
        </div>

        {/* Review List */}
        {questions.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold px-2">Review Answers</h3>
            <div className="space-y-4">
              {questions.map((q, i) => {
                const userAnswer = selections[i] ?? null;
                const isCorrect = userAnswer === q.correctIndex;
                const answered = userAnswer !== null && userAnswer !== undefined;

                return (
                  <Card
                    key={i}
                    className={`border-none rounded-[1.5rem] ${
                      !answered
                        ? "bg-muted/30"
                        : isCorrect
                        ? "bg-green-500/5"
                        : "bg-red-500/5"
                    }`}
                  >
                    <CardContent className="p-6 flex items-start justify-between gap-4">
                      <div className="space-y-1.5 flex-1">
                        <p className="font-semibold text-sm text-muted-foreground">
                          Q{i + 1}
                        </p>
                        <p className="font-medium">{q.question}</p>
                        <p className="text-sm">
                          <span className="text-muted-foreground">Correct: </span>
                          <span className="text-green-600 dark:text-green-400 font-medium">
                            {q.options[q.correctIndex]}
                          </span>
                        </p>
                        {answered && !isCorrect && (
                          <p className="text-sm">
                            <span className="text-muted-foreground">Your answer: </span>
                            <span className="text-red-500 font-medium">
                              {q.options[userAnswer!]}
                            </span>
                          </p>
                        )}
                        {!answered && (
                          <p className="text-sm text-muted-foreground italic">
                            Not answered
                          </p>
                        )}
                        {q.explanation && (
                          <p className="text-xs text-muted-foreground pt-1 italic border-t border-border mt-2 pt-2">
                            {q.explanation}
                          </p>
                        )}
                      </div>
                      <div className="shrink-0 mt-1">
                        {!answered ? null : isCorrect ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-500" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* New Quiz Button */}
        <div className="flex justify-center pt-8 pb-12">
          <Link href="/">
            <Button
              size="lg"
              className="rounded-full gap-2 px-12 h-16 shadow-lg shadow-primary/20"
            >
              <RotateCcw className="w-5 h-5" />
              New Quiz
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-3xl mx-auto space-y-12">
        <Skeleton className="w-24 h-10 rounded-full" />
        <div className="flex flex-col items-center gap-6">
          <Skeleton className="w-48 h-48 rounded-full" />
          <Skeleton className="w-48 h-6 rounded-lg" />
          <Skeleton className="w-64 h-4 rounded-lg" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="w-full h-28 rounded-[1.5rem]" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <ResultsContent />
    </Suspense>
  );
}
