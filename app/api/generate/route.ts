import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { partyLevel, campaignTheme, settingPreference, tone, sessionLength, combatToRP, homebrewAllowance, playerExperience } = body;
    const prompt = `You are an expert D&D 5e dungeon master. Generate a complete D&D 5th Edition campaign module.\n\n**Inputs:**\n- Party Level: ${partyLevel}\n- Campaign Theme: ${campaignTheme}\n- Setting Preference: ${settingPreference}\n- Tone: ${tone}\n- Session Length: ${sessionLength}\n- Combat-to-RP Ratio: ${combatToRP}\n- Homebrew Allowance: ${homebrewAllowance}\n- Player Experience Level: ${playerExperience}\n\nGenerate a detailed markdown document:\n\n# D&D 5e Campaign Module\n\n## Campaign Arc Overview\n- Campaign title and premise\n- Overarching narrative\n- Major story beats (3-5)\n\n## Session-by-Session Breakdown\n- Session 1: Hook and introduction\n- Session 2-3: First arc\n- Session 4-5: Mid-campaign twist\n- Session 6+: Climax and resolution\n\n## NPC Stat Blocks\n- Main villain (full stat block)\n- Key allies (2-3 with abbreviated blocks)\n- Notable NPCs (name, motivation, stat line)\n\n## Map Descriptions\n- Key locations with detailed descriptions\n- Secret areas and hidden content\n- Visual landmarks\n\n## Encounter Balance Analysis\n- Combat encounter difficulty ratings\n- XP budget breakdown\n- Tactical recommendations\n\n## Loot Distribution\n- Major treasures and artifacts\n- Gold and mundane loot\n- Magical item attunement notes\n\n## Faction Descriptions\n- Main factions (2-3)\n- Their goals and conflicts\n- Player faction reputation\n\n## Subplot Hooks\n- 3-5 side story threads\n- Personal character hooks\n- Foreshadowing elements\n\nFormat as clean markdown with proper stat block formatting.`;
    const apiKey = process.env.DEEPSEEK_API_KEY;
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.7, max_tokens: 3500 }),
    });
    if (!response.ok) { const err = await response.json().catch(() => ({})); throw new Error(err.error?.message || `API error ${response.status}`); }
    const data = await response.json();
    return NextResponse.json({ output: data.choices?.[0]?.message?.content || 'No output.' });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed' }, { status: 500 });
  }
}
