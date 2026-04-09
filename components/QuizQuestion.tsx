import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from "lucide-react";

interface QuizQuestionProps {
  question: string;
  options: string[];
  selectedIndex: number | null;
  correctIndex: number | null;
  onSelect: (index: number) => void;
}

export function QuizQuestion({
  question,
  options,
  selectedIndex,
  correctIndex,
  onSelect,
}: QuizQuestionProps) {
  const letters = ["A", "B", "C", "D"];
  const isRevealed = correctIndex !== null;

  const getVariant = (index: number) => {
    if (!isRevealed) {
      return selectedIndex === index ? "default" : "outline";
    }
    return "outline";
  };

  const getClassName = (index: number) => {
    const base =
      "h-20 text-lg justify-start gap-4 px-6 border-2 transition-all duration-200 w-full";

    if (!isRevealed) {
      return selectedIndex === index
        ? `${base} border-primary bg-primary/10 text-primary hover:bg-primary/20`
        : `${base} hover:border-primary/50`;
    }

    if (index === correctIndex) {
      return `${base} border-green-500 bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/10`;
    }
    if (index === selectedIndex && index !== correctIndex) {
      return `${base} border-red-400 bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/10`;
    }
    return `${base} opacity-50`;
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <Card className="border-none shadow-none bg-transparent">
        <CardContent className="pt-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-center leading-tight">
            {question}
          </h2>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option, index) => (
          <Button
            key={index}
            variant={getVariant(index)}
            className={getClassName(index)}
            onClick={() => onSelect(index)}
            disabled={isRevealed}
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-sm font-bold shrink-0">
              {letters[index]}
            </span>
            <span className="flex-1 text-left truncate">{option}</span>
            {isRevealed && index === correctIndex && (
              <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
            )}
            {isRevealed && index === selectedIndex && index !== correctIndex && (
              <XCircle className="w-5 h-5 text-red-500 shrink-0" />
            )}
          </Button>
        ))}
      </div>
    </div>
  );
}
