import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";

export async function POST(req: Request) {
  try {
    const { topic, level } = await req.json();

    if (!topic || !level) {
      return new Response(
        JSON.stringify({ error: "Topic and level are required" }),
        { status: 400 }
      );
    }

    const prompt = `
You are an expert teacher.

Create EXACTLY 10 ${level.toUpperCase()} level MCQ questions on "${topic}".

Return ONLY valid JSON in the following format (no extra text):

{
  "questions": [
    {
      "question": "Question text",
      "options": {
        "A": "Option text",
        "B": "Option text",
        "C": "Option text",
        "D": "Option text"
      },
      "correctAnswer": "B"
    }
  ]
}

Rules:
- Exactly 10 questions
- 4 options per question
- correctAnswer must be A, B, C, or D
- Do NOT add explanations
- Do NOT add markdown
`;

    const result = await generateText({
      model: groq("llama-3.1-8b-instant"),
      prompt,
    });

    // 🔑 Parse AI JSON safely
    const parsed = JSON.parse(result.text);

    return new Response(
      JSON.stringify({
        questions: parsed.questions,
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("QUIZ API ERROR:", error);

    return new Response(
      JSON.stringify({
        error: "Failed to generate quiz",
      }),
      { status: 500 }
    );
  }
}
