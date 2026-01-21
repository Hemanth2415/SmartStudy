import clientPromise from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("BODY:", body);

    const client = await clientPromise;
    console.log("CONNECTED TO MONGO");

    const db = client.db("smartstudy");

    await db.collection("quiz_attempts").insertOne({
      topic: body.topic,
      level: body.level,
      score: body.score,
      total: body.total,
      createdAt: new Date(),
    });

    return Response.json({ success: true });
  } catch (error: any) {
    console.error("SAVE QUIZ ERROR:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500 }
    );
  }
}
