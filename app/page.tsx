"use client";

import React, { useState, useRef, useTransition } from "react";
import { ArrowRight, Upload, Zap, BookOpen, FileText, X, Loader2 } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { generateContent } from "@/app/actions";

export default function HomePage() {
  const [mode, setMode] = useState<"quiz" | "flashcard">("quiz");
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileError(null);
    setFileName(file.name);

    const ext = file.name.split(".").pop()?.toLowerCase();

    if (ext === "txt") {
      const text = await file.text();
      setNotes(text);
    } else if (ext === "pdf" || ext === "docx") {
      const form = new FormData();
      form.append("file", file);
      try {
        const res = await fetch("/api/extract", { method: "POST", body: form });
        if (!res.ok) throw new Error("Extraction failed");
        const json = await res.json();
        setNotes(json.text ?? "");
      } catch {
        setFileError("Failed to extract text from file. Please paste your notes manually.");
        setFileName(null);
      }
    } else {
      setFileError("Unsupported file type. Please use .pdf, .docx, or .txt");
      setFileName(null);
    }
  };

  const clearFile = () => {
    setFileName(null);
    setNotes("");
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = () => {
    if (!notes.trim() || notes.trim().length < 20) {
      setFileError("Please provide at least 20 characters of notes.");
      return;
    }
    setFileError(null);
    const formData = new FormData();
    formData.set("notes", notes.trim());
    formData.set("mode", mode);
    startTransition(async () => {
      await generateContent(formData);
    });
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 md:p-12 flex flex-col items-center justify-center">
        <div className="max-w-3xl w-full space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Quizzy AI
            </h1>
            <p className="text-xl text-muted-foreground font-medium">
              Learn any topic with fun
            </p>
          </div>

          {/* Main Card */}
          <Card className="border-none shadow-2xl shadow-primary/5 bg-card/80 backdrop-blur-xl rounded-[2.5rem] overflow-hidden">
            <CardContent className="p-8 md:p-12 space-y-8">

              {/* Drop Zone */}
              <div
                className="group relative border-2 border-dashed border-muted-foreground/20 rounded-[2rem] p-10 transition-all hover:border-primary/50 hover:bg-primary/5 flex flex-col items-center justify-center gap-4 cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                {fileName ? (
                  <>
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <FileText className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold truncate max-w-[260px]">{fileName}</p>
                      <p className="text-sm text-muted-foreground">File loaded — text extracted</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); clearFile(); }}
                      className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                      <Upload className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold">Drop your notes here</p>
                      <p className="text-sm text-muted-foreground">PDF, DOCX, or TXT — or paste text below</p>
                    </div>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>

              {/* Error message */}
              {fileError && (
                <p className="text-sm text-destructive font-medium px-2">{fileError}</p>
              )}

              {/* Textarea */}
              <Textarea
                placeholder="Or paste your topic/notes here..."
                className="min-h-[120px] rounded-2xl border-none bg-secondary/50 focus-visible:ring-primary/20 p-4 text-lg"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />

              {/* Controls Row */}
              <div className="flex flex-col md:flex-row gap-6 items-end">
                {/* Mode selector */}
                <div className="flex-1 space-y-4 w-full">
                  <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground px-1">
                    Mode
                  </p>
                  <div className="flex gap-2 p-1.5 bg-secondary/50 rounded-2xl w-fit">
                    <Button
                      type="button"
                      variant={mode === "quiz" ? "default" : "ghost"}
                      onClick={() => setMode("quiz")}
                      className="rounded-xl gap-2 px-6"
                    >
                      <Zap className="w-4 h-4" /> Quiz
                    </Button>
                    <Button
                      type="button"
                      variant={mode === "flashcard" ? "default" : "ghost"}
                      onClick={() => setMode("flashcard")}
                      className="rounded-xl gap-2 px-6"
                    >
                      <BookOpen className="w-4 h-4" /> Flash card
                    </Button>
                  </div>
                </div>

                {/* Generate button */}
                <Button
                  type="button"
                  size="icon"
                  className="w-16 h-16 rounded-2xl shadow-lg shadow-primary/20 shrink-0"
                  onClick={handleSubmit}
                  disabled={isPending}
                >
                  {isPending ? (
                    <Loader2 className="w-8 h-8 animate-spin" />
                  ) : (
                    <ArrowRight className="w-8 h-8" />
                  )}
                </Button>
              </div>

              {/* Loading state label */}
              {isPending && (
                <p className="text-sm text-muted-foreground text-center animate-pulse">
                  Quizzy AI is generating your {mode === "quiz" ? "quiz" : "flashcards"}...
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
