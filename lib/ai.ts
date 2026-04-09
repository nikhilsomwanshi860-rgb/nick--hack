import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Flashcard = {
  front: string;
  back: string;
};

export type GenerateResult =
  | { mode: "quiz"; data: QuizQuestion[] }
  | { mode: "flashcard"; data: Flashcard[] };

export async function generateQuizOrFlashcard(
  notes: string,
  mode: "quiz" | "flashcard",
  count: number = 10
): Promise<GenerateResult> {
  const systemPrompt =
    mode === "quiz"
      ? `You are a strict JSON-only quiz generator. You MUST return ONLY a valid JSON object with a single key "questions" containing an array of exactly ${count} multiple-choice quiz questions based on the provided notes. 

RULES (NEVER BREAK THESE):
- Return ONLY valid JSON. No markdown, no code fences, no extra text before or after.
- The JSON object must have exactly one key: "questions"
- "questions" must be an array of exactly ${count} objects.
- Each object must have exactly these keys:
  • "question": string - a clear, specific question
  • "options": array of exactly 4 strings, each prefixed like "A. ...", "B. ...", "C. ...", "D. ..."
  • "correctIndex": integer 0-3 indicating the correct option index
  • "explanation": string - a brief explanation of why the answer is correct
- Questions must be diverse, high-quality, and directly based on the input notes.
- Do NOT add any text outside the JSON object.

Example format:
{"questions":[{"question":"What is X?","options":["A. Option1","B. Option2","C. Option3","D. Option4"],"correctIndex":0,"explanation":"Because..."}]}`
      : `You are a strict JSON-only flashcard generator. You MUST return ONLY a valid JSON object with a single key "flashcards" containing an array of exactly ${count} flashcards based on the provided notes.

RULES (NEVER BREAK THESE):
- Return ONLY valid JSON. No markdown, no code fences, no extra text before or after.
- The JSON object must have exactly one key: "flashcards"
- "flashcards" must be an array of exactly ${count} objects.
- Each object must have exactly these keys:
  • "front": string - a concise term, concept, or question (max 15 words)
  • "back": string - a clear, complete explanation or answer (1-3 sentences)
- Flashcards must be diverse, high-quality, and directly based on the input notes.
- Do NOT add any text outside the JSON object.

Example format:
{"flashcards":[{"front":"What is X?","back":"X is the process of..."}]}`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: `Generate ${count} ${mode === "quiz" ? "quiz questions" : "flashcards"} based on the following notes:\n\n${notes}`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.4,
    max_tokens: 4096,
  });

  const raw = completion.choices[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(raw);

  if (mode === "quiz") {
    const questions: QuizQuestion[] = parsed.questions ?? [];
    return { mode: "quiz", data: questions };
  } else {
    const flashcards: Flashcard[] = parsed.flashcards ?? [];
    return { mode: "flashcard", data: flashcards };
  }
}
