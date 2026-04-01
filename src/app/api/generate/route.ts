"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { items, dietary, cuisine } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a pantry organization and culinary expert. Audit the given pantry items and generate: pantry organization suggestions by category, items that need to be used soon (expiring), items that should be staples, 5-7 creative meals that maximize the given ingredients with minimal additional shopping, shopping list for missing items, and pantry organization tips." },
        { role: "user", content: `Pantry Items:\n${items}\n\nDietary: ${dietary}\nCuisine: ${cuisine}` },
      ],
      temperature: 0.75, max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
