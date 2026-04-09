"use server";

import { redirect } from "next/navigation";
import { generateQuizOrFlashcard } from "@/lib/ai";

export async function generateContent(formData: FormData) {
  const notes = formData.get("notes") as string;
  const mode = formData.get("mode") as "quiz" | "flashcard";

  if (!notes || notes.trim().length < 20) {
    throw new Error("Please provide at least 20 characters of notes.");
  }

  const result = await generateQuizOrFlashcard(notes.trim(), mode, 10);
  const encoded = encodeURIComponent(JSON.stringify(result.data));

  if (mode === "quiz") {
    redirect(`/quiz?data=${encoded}`);
  } else {
    redirect(`/flashcard?data=${encoded}`);
  }
}
