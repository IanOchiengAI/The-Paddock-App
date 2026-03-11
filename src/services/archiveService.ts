import { ArchiveBrief, ArchiveCardData } from "../types";
import { ergastService } from "./ergastService";
import { geminiService } from "./geminiService";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { safeGet, safeSet } from "../utils/storage";

export async function generateArchiveStory(archive: ArchiveBrief): Promise<ArchiveCardData[]> {
  // Check cache first — never regenerate
  const cacheKey = `${STORAGE_KEYS.ARCHIVE_CACHE}_${archive.id}`;
  const cached = safeGet<ArchiveCardData[] | null>(cacheKey, null);
  if (cached) {
    return cached;
  }

  const prompt = `
You are writing story cards for a Formula 1 fan education app called The Paddock.

Generate exactly ${archive.totalCards} story cards about: ${archive.title}

Brief: ${archive.generationBrief}

STRICT RULES:
- Each card maximum 5 sentences
- Use only verified, accurate F1 facts
- Tone: authoritative, passionate, documentary-style — like a great sports film narration
- Each card must work as a standalone moment, not a paragraph in an essay
- Vary card types throughout the story
- Never fabricate statistics or quotes
- Final card must connect this story to something relevant in F1 today
- For tragedy category archives: tone must be respectful and solemn. No sensationalism whatsoever.

Return ONLY a valid JSON array.
No preamble. No explanation.
No markdown code fences.
Start your response with [ and end with ]

JSON structure for each card:
[
  {
    "cardNumber": 1,
    "type": "intro",
    "headline": "Short punchy headline max 6 words",
    "body": "Card content. Max 5 sentences. Factually accurate.",
    "statHighlight": null,
    "quote": null,
    "backgroundStyle": "gradient",
    "accentColour": "${archive.coverColour}"
  }
]

Card type rules:
"intro"    — opening hook, set the scene
"stat"     — key statistics, populate statHighlight: { primary, primaryLabel, secondary, secondaryLabel }
"moment"   — defining race/season moment
"quote"    — real historical quote, populate quote: { text, attribution, year }. Leave body as null.
"data"     — head-to-head comparison, populate statHighlight
"outcome"  — what happened as a result
"legacy"   — why it matters today

backgroundStyle options:
"gradient"     — standard story card
"stat_focused" — when statHighlight set
"quote_focused"— when quote set
"split"        — comparison/data cards

Distribute these types naturally across ${archive.totalCards} cards.
  `;

  try {
    const response = await geminiService.generateContent(
      prompt,
      undefined,
      [],
      {
        maxOutputTokens: 2000,
        temperature: 0.7,
        topP: 0.85
      }
    );

    // Clean any accidental markdown formatting from response
    const cleanJson = response
      .replace(/```json\s*/gi, '')
      .replace(/```\s*/gi, '')
      .trim();

    // Validate it starts and ends correctly before parsing
    if (!cleanJson.startsWith('[') || !cleanJson.endsWith(']')) {
      throw new Error("Invalid JSON structure");
    }

    const cards = JSON.parse(cleanJson);

    // Validate minimum card count
    if (!Array.isArray(cards) || cards.length < 3) {
      throw new Error("Insufficient cards");
    }

    // Cache permanently
    safeSet(cacheKey, cards);

    return cards;

  } catch (error) {
    console.error('Archive generation failed:', error);
    // Return minimal fallback cards so the UI never breaks
    return generateFallbackCards(archive);
  }
}

function generateFallbackCards(archive: ArchiveBrief): ArchiveCardData[] {
  return [
    {
      cardNumber: 1,
      type: "intro",
      headline: archive.title,
      body: `${archive.subtitle}. This story is loading. Check your connection and try again.`,
      statHighlight: null,
      quote: null,
      backgroundStyle: "gradient",
      accentColour: archive.coverColour
    }
  ];
}

export async function updateFoundingSeasonArchive() {
  try {
    // Use ergastService for robust fetching with cache and fallbacks
    const lastRaceRes = await ergastService.getLastResults();
    if (!lastRaceRes.data) {
      throw new Error("No race data available from Ergast/Jolpica");
    }
    const race = (lastRaceRes.data as any).MRData.RaceTable.Races[0];
    
    if (!race || !race.Results || race.Results.length < 3) return;
    
    const round = race.round;
    const raceName = race.raceName;
    const winner = race.Results[0].Driver.familyName;
    const winnerTeam = race.Results[0].Constructor.name;
    const p2 = race.Results[1].Driver.familyName;
    const p3 = race.Results[2].Driver.familyName;
    
    // Check if we already have a card for this round
    const existingCards = safeGet<ArchiveCardData[]>(STORAGE_KEYS.FOUNDING_CARDS_CACHE, []);
    
    const alreadyGenerated = existingCards.some(c => c.round === parseInt(round));
    if (alreadyGenerated) return;

    // Build auto-brief from race data
    const dnfs = race.Results
      .filter((r: any) => r.status !== 'Finished' && !r.status.includes('Lap'))
      .map((r: any) => r.Driver.familyName)
      .join(', ') || 'none';

    const autoBrief = `Round ${round} of the 2026 season: ${raceName}. Winner: ${winner} (${winnerTeam}). Podium: ${winner}, ${p2}, ${p3}. Retirements: ${dnfs}. Write a single compelling story card about this race — what was the key strategic or dramatic moment that defined it? Connect it to the 2026 championship story so far. Tone: live race report meets historical documentation. This is the founding season of The Paddock app — the users reading this were here from the beginning.`;

    // Generate single card for this race
    const prompt = `
You are documenting the 2026 Formula 1 season for a fan app's "Founding Season Archive" — a live record being written race by race.

${autoBrief}

Return ONLY a single JSON object (not an array). No markdown. No preamble.
Start with { end with }

{
  "round": ${round},
  "raceName": "${raceName}",
  "cardNumber": ${existingCards.length + 1},
  "type": "moment",
  "headline": "Short punchy race headline",
  "body": "3-4 sentences about this race. What defined it strategically or dramatically. Accurate to the results provided.",
  "winner": "${winner}",
  "team": "${winnerTeam}",
  "backgroundStyle": "gradient",
  "accentColour": "#C9A84C",
  "generatedAt": "${new Date().toISOString()}"
}
    `;

    const response = await geminiService.generateContent(
      prompt,
      undefined,
      [],
      {
        maxOutputTokens: 400,
        temperature: 0.75
      }
    );

    const cleanJson = response
      .replace(/```json\s*/gi, '')
      .replace(/```\s*/gi, '')
      .trim();

    const newCard = JSON.parse(cleanJson);
    
    // Add to founding season cards
    existingCards.push(newCard);
    safeSet(STORAGE_KEYS.FOUNDING_CARDS_CACHE, existingCards);

  } catch(error) {
    console.error('Founding season card failed:', error);
    // Fail silently — try again next app open
  }
}
