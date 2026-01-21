import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("smartstudy");

    const data = await db
      .collection("quiz_attempts")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return Response.json(data);
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch history" }),
      { status: 500 }
    );
  }
}
