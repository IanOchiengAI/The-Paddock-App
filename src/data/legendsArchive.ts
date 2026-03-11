import { ArchiveBrief } from "../types";

export const LEGENDS_ARCHIVES: ArchiveBrief[] = [
  // ── FREE — unlocked by default ──
  {
    id: "f1_basics_story",
    title: "How Formula 1 Works",
    subtitle: "The Complete Beginner's Guide",
    era: "Present",
    category: "technical",
    totalCards: 5,
    coverColour: "#E8002D",
    unlockRequirement: { 
      type: "free",
      threshold: 0 
    },
    previewTeaser: "Everything you need to watch F1 and actually understand what's happening.",
    generationBrief: "A beginner's guide to Formula 1 for new fans. Cover: how the points system works (25 for a win down to 1 for P10), what constructors are and why they matter separately from drivers, what a race weekend looks like (practice, qualifying, race), how tyres define strategy, and why the pit stop is the most important 30 seconds of any race. Tone: welcoming and exciting — make a new fan feel like they've been given the keys to something incredible.",
    tags: ["Beginners", "Strategy", "Rules", "Tyres"]
  },
  {
    id: "2026_new_era",
    title: "F1's Biggest Revolution",
    subtitle: "The 2026 Regulation Changes",
    era: "2026",
    category: "technical",
    totalCards: 6,
    coverColour: "#8B00FF",
    unlockRequirement: { 
      type: "free",
      threshold: 0 
    },
    previewTeaser: "The most radical rule change in Formula 1 history. Everything changes in 2026.",
    generationBrief: "The 2026 F1 regulation revolution. Cover: why DRS was abolished and replaced with Active Aero (Straight Mode and Corner Mode), what Overtake Mode and Boost Mode mean for racing and strategy, the shift to near 50/50 power split between combustion and electrical, the six power unit suppliers and why that's historic, Cadillac as the first new team since 2016 and Audi's entry via Sauber, and why Lewis Hamilton called it the biggest regulation change of his career. End with why 2026 could reset the entire competitive order.",
    tags: ["2026", "Active Aero", "Cadillac", "Audi", "Regulations"]
  },

  // ── 40% ACCURACY UNLOCK ──
  {
    id: "schumacher_era_2000_2004",
    title: "Five and the Art of Dominance",
    subtitle: "Schumacher's Untouchable Era",
    era: "2000-2004",
    category: "championship",
    totalCards: 7,
    coverColour: "#CC0000",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 40 
    },
    previewTeaser: "Five consecutive world championships. One man. One team. An era nobody could touch.",
    generationBrief: "Michael Schumacher's five consecutive world championships with Ferrari from 2000 to 2004. Cover: the 21-year wait for Ferrari's first title since 1979 and what it meant to end it in 2000, Ross Brawn's strategic genius as the architect behind Schumacher, the 2004 season where Ferrari won 15 of 18 races — the most dominant season in history until McLaren 1988, how Schumacher's physical fitness revolutionised driver preparation, the controversies (Jerez 1997, Monaco 2006) that complicated his legacy, and how his records stood until Hamilton surpassed them. End with what true dominance costs a sport in terms of fan engagement.",
    tags: ["Schumacher", "Ferrari", "Ross Brawn", "Dominance"]
  },
  {
    id: "mclaren_honda_1988",
    title: "The Most Dominant Car in History",
    subtitle: "McLaren's Perfect Season",
    era: "1988",
    category: "team",
    totalCards: 6,
    coverColour: "#FF8000",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 40 
    },
    previewTeaser: "15 wins from 16 races. Two drivers. One team. The rest of the grid was racing for third.",
    generationBrief: "McLaren-Honda's 1988 season — the most dominant in F1 history. Cover: the technical superiority of the Honda turbo engine in its final year before the turbo ban, how McLaren won 15 of 16 races with Senna and Prost, the one race they lost (Monza, where both McLarens retired and Berger won for Ferrari to the crowd's joy), the intra-team rivalry that was already building between Senna and Prost, and why this season is used as the benchmark for all dominance comparisons since. Include the statistic that McLaren scored more than double the points of their nearest constructor rival. End with whether Red Bull 2023 surpassed them.",
    tags: ["McLaren", "Honda", "1988", "Senna", "Prost", "Dominance"]
  },

  // ── 55% ACCURACY UNLOCK ──
  {
    id: "senna_prost_rivalry",
    title: "The War at the Top",
    subtitle: "Senna vs Prost 1988-1990",
    era: "1988-1990",
    category: "rivalry",
    totalCards: 7,
    coverColour: "#E8002D",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 55 
    },
    previewTeaser: "Two teammates. One team. Zero tolerance for each other.",
    generationBrief: "The Senna vs Prost rivalry at McLaren and beyond, 1988-1990. Cover: their coexistence during McLaren's 1988 dominance and the tension underneath it, Suzuka 1989 where Prost turned in on Senna at the chicane and Senna was disqualified despite restarting, Prost moving to Ferrari for 1990, Suzuka 1990 where Senna deliberately drove into Prost at Turn 1 on lap 1 and later admitted it, the philosophical contrast between them (Prost the Professor — calculated and political, Senna transcendent and spiritual), the famous Prost quote about gaps that no longer exist, and why every F1 rivalry since is measured against theirs. End by connecting to Hamilton vs Verstappen 2021.",
    tags: ["Senna", "Prost", "McLaren", "Rivalry", "1989", "1990"]
  },
  {
    id: "ferrari_2000_return",
    title: "The Prancing Horse Returns",
    subtitle: "Ferrari's Championship After 21 Years",
    era: "1999-2000",
    category: "comeback",
    totalCards: 6,
    coverColour: "#CC0000",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 55 
    },
    previewTeaser: "21 years without a drivers' title. A nation waiting. One race to end it.",
    generationBrief: "Ferrari's return to the constructors championship in 1999 and Schumacher's first drivers title with Ferrari in 2000 — ending a 21-year drought since Jody Scheckter in 1979. Cover: what those 21 years without a title meant to Ferrari and Italy, the 1999 season where Schumacher broke his leg at Silverstone and Irvine almost won the championship as replacement, the emotion of Monza 2000 when Schumacher won the title on home soil and broke down in tears on the radio, Ross Brawn and Jean Todt's role in rebuilding Ferrari as a championship organisation, and what this victory unlocked — 5 consecutive titles to follow. End with what winning means differently to Ferrari than to any other team.",
    tags: ["Ferrari", "Schumacher", "2000", "Ross Brawn", "Italy"]
  },

  // ── 65% ACCURACY UNLOCK ──
  {
    id: "hamilton_era_2014_2020",
    title: "The Greatest of His Era",
    subtitle: "Hamilton's Six Titles with Mercedes",
    era: "2014-2020",
    category: "championship",
    totalCards: 8,
    coverColour: "#00D2BE",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 65 
    },
    previewTeaser: "Six world championships. 103 race wins. Every record Schumacher set. Surpassed.",
    generationBrief: "Lewis Hamilton's dominant era with Mercedes 2014-2020 and his record 7th world championship. Cover: the hybrid era advantage Mercedes built from 2014 that no team could match, the intra-team rivalry with Rosberg that peaked in 2016 (Rosberg winning then immediately retiring), the 2017 and 2018 battles with Vettel and Ferrari that came closer than the results suggest, Hamilton breaking Schumacher's records for wins (91) and championships (7) in 2020, his activism and advocacy making him larger than the sport itself, the technical genius of Mercedes under Toto Wolff and Andy Cowell, and the debate around whether his dominance reflects greatness or machinery. End with his shock move to Ferrari for 2025 and what it means for his legacy.",
    tags: ["Hamilton", "Mercedes", "Records", "Rosberg", "Vettel"]
  },
  {
    id: "red_bull_rise_2010",
    title: "The Upstart Becomes a Dynasty",
    subtitle: "Red Bull and Vettel's Four Titles",
    era: "2010-2013",
    category: "team",
    totalCards: 7,
    coverColour: "#1E41FF",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 65 
    },
    previewTeaser: "An energy drink company built the most dominant car in the world. Nobody saw it coming.",
    generationBrief: "Red Bull Racing's rise from midfield constructor to four consecutive championship winners 2010-2013. Cover: Adrian Newey's genius in designing the RB6-RB9 cars and what made them technically superior (exhaust blown diffuser, pullrod suspension), the 2010 title fight that went to the final race between four drivers (Vettel, Hamilton, Alonso, Webber), the multi-21 team orders controversy in Malaysia 2013 where Webber ignored orders, Vettel's 9 consecutive wins to end 2013, how Red Bull made aerodynamics the dominant championship factor, and the parallels to their 2021-2023 dominance under Max Verstappen. End with what Red Bull proved about how to build a championship team from scratch.",
    tags: ["Red Bull", "Vettel", "Newey", "Webber", "2010"]
  },

  // ── 75% ACCURACY UNLOCK ──
  {
    id: "hamilton_verstappen_2021",
    title: "The Last Lap",
    subtitle: "The 2021 Championship Finale",
    era: "2021",
    category: "championship",
    totalCards: 8,
    coverColour: "#1E41FF",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 75 
    },
    previewTeaser: "Last lap. Last corner. The most controversial finish in F1 history.",
    generationBrief: "The 2021 Abu Dhabi Grand Prix finale and the Hamilton vs Verstappen championship battle. Cover: the full season of collisions and controversy between them (Silverstone, Monza, Saudi Arabia), Abu Dhabi where Hamilton led comfortably until a late safety car, race director Michael Masi's controversial decision to allow only lapped cars between them to unlap before a one-lap shootout, Verstappen winning on fresh tyres vs Hamilton on old, the FIA investigation and Masi's removal, the debate that continues today about whether the result was sporting. Handle with complete factual neutrality — present both perspectives without taking sides. End with what the controversy revealed about the fragility of sporting legitimacy and the changes the FIA made to race direction as a result.",
    tags: ["Hamilton", "Verstappen", "2021", "Abu Dhabi", "Masi"]
  },
  {
    id: "senna_imola_1994",
    title: "The Weekend That Changed Everything",
    subtitle: "Imola 1994",
    era: "1994",
    category: "tragedy",
    totalCards: 6,
    coverColour: "#333333",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 75 
    },
    previewTeaser: "The weekend that made Formula 1 confront what it truly was — and change forever.",
    generationBrief: "The 1994 San Marino Grand Prix at Imola and its permanent impact on Formula 1 safety. Handle with complete solemnity and respect throughout — no sensationalism, no drama for drama's sake. Cover: Rubens Barrichello's serious crash in practice, Roland Ratzenberger's fatal accident in qualifying and the context of who he was and what his F1 dream meant, Senna's role as GPDA director and his visible distress that weekend, the race and what happened at Tamburello, the global outpouring of grief — particularly in Brazil, and most importantly: the safety revolution that followed. Focus the final two cards entirely on how F1 transformed — barriers, helmet standards, medical response, the Sid Watkins legacy — and how no driver has died in an F1 race since. End with the idea that Senna's death made the sport safer for every driver who followed him. Tone: a respectful tribute, not a dramatic retelling.",
    tags: ["Senna", "Imola", "1994", "Safety", "Ratzenberger"]
  },

  // ── 85% ACCURACY UNLOCK ──
  {
    id: "vettel_2012_comeback",
    title: "The Championship Nobody Expected",
    subtitle: "Vettel's Comeback from Nowhere",
    era: "2012",
    category: "comeback",
    totalCards: 7,
    coverColour: "#1E41FF",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 85 
    },
    previewTeaser: "Six different winners in the first seven races. Vettel wasn't even the favourite at his own team.",
    generationBrief: "Sebastian Vettel's 2012 world championship — the most unpredictable title fight of the modern era. Cover: the extraordinary start to the season where 7 different drivers won the first 7 races (unprecedented in the modern era), Vettel's shocking early form including a retirement from the lead in Bahrain, Fernando Alonso's brilliant season driving an inferior Ferrari to championship contention and why many consider it his greatest year, the championship swinging at the final race in Brazil with the famous first-lap puncture for Vettel and his recovery drive, the moment Vettel crossed the line and the numbers were confirmed, and the debate about whether Alonso or Vettel was the more deserving champion that year. End with what the 2012 season proved about never writing off a championship until the mathematics are impossible.",
    tags: ["Vettel", "Alonso", "2012", "Ferrari", "Brazil", "Comeback"]
  },
  {
    id: "greatest_wet_races",
    title: "When Rain Rewrites History",
    subtitle: "F1's Greatest Wet Weather Moments",
    era: "1991-2021",
    category: "moment",
    totalCards: 9,
    coverColour: "#0066CC",
    unlockRequirement: { 
      type: "accuracy",
      threshold: 85 
    },
    previewTeaser: "When it rains in Formula 1, anything can happen. And it usually does.",
    generationBrief: "Five of Formula 1's greatest wet weather races and what they reveal about skill, bravery and strategy. Cover each as its own card: (1) Brazil 1991 — Senna nursing a broken gearbox to the finish, changing gears manually, to win in front of his home crowd, (2) Nurburgring 1997 — Schumacher's first race back after his broken leg, winning in treacherous conditions to show his genius, (3) European GP 1997 — Villeneuve vs Schumacher and the championship collision that ended in Schumacher's disqualification from the season, (4) Brazil 2003 — Räikkönen finishing second in the rain to lose the championship by a single point, (5) Spa 2021 — the race that wasn't, completing 3 laps behind the safety car before being declared with half points. End with why wet races reveal driver skill more than any dry race — and why rain is simultaneously feared and loved by F1 fans worldwide.",
    tags: ["Wet Weather", "Senna", "Schumacher", "Spa", "Brazil"]
  }
];

export const FOUNDING_SEASON_ARCHIVE: ArchiveBrief = {
  id: "founding_season_2026",
  title: "The Year Everything Changed",
  subtitle: "2026 — As It Happens",
  era: "2026",
  category: "technical",
  totalCards: 0, // Dynamic
  coverColour: "#C9A84C",
  unlockRequirement: { 
    type: "founding_season",
    threshold: 0 
  },
  isLive: true,
  previewTeaser: "You are here for the beginning of a new era. This story is being written right now.",
  tags: ["2026", "Live", "Founding Season"],
  generationBrief: "Live documentation of the 2026 season."
};
