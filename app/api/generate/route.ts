import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { partySize, partyLevel, genre, additional } = await req.json();

    if (!partySize || !partyLevel || !genre) {
      return NextResponse.json(
        { error: "Party size, level, and genre are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt =
      "You are an expert Dungeon Master and TTRPG game designer. Generate a complete, detailed D&D campaign based on the user's inputs. Include: Campaign Overview & Pitch, Major NPCs with stat blocks and motivations, Location Descriptions with Map Notes, Encounter Design (balanced for party size/level), Session-by-Session Plot Hooks (minimum 3 sessions), Dungeon/Mission Objectives, Rewards & Treasure, and Roleplaying Tips for the DM. Use markdown formatting with clear headers.";

    const userPrompt =
      `Party Size: ${partySize} players\n` +
      `Party Level: ${partyLevel}\n` +
      `Campaign Genre/Setting: ${genre}\n` +
      `Additional Notes: ${additional || "None"}\n\n` +
      `Generate a complete, immersive D&D campaign with NPCs, encounters, map descriptions, and session hooks.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 2500,
      temperature: 0.9,
    });

    const output = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
