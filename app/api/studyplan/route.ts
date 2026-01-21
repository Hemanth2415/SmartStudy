import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.subjects || !body.examDate) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Missing required inputs",
        }),
        { status: 400 }
      );
    }

    const result = await generateText({
      model: groq("llama-3.1-8b-instant"),
      prompt: `
You are an expert study planner.

Create a detailed, DAY-WISE study plan.

Subjects: ${body.subjects}
Exam Date: ${body.examDate}
Weak Topics: ${body.weakTopics || "None"}
Daily Study Hours: ${body.hours || "Not specified"}

Format exactly like:
Day 1:
Day 2:
Day 3:
also make it UI friendly
...
`,
    });

    return new Response(
      JSON.stringify({
        success: true,
        plan: result.text,
      }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("STUDYPLAN GROQ ERROR:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || "Internal Server Error",
      }),
      { status: 500 }
    );
  }
}
