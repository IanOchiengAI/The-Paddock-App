import { Type } from "@google/genai";

export type LessonCategory = "strategy" | "tyres" | "regulations" | "history" | "cars" | "2026" | "circuits";

export interface LessonSection {
  heading: string;
  body: string;
  visual?: "undercut_diagram" | "tyre_delta_graph" | "compound_comparison" | "active_aero_demo" | "drs_zone" | "points_table";
}

export interface Lesson {
  id: string;
  title: string;
  category: LessonCategory;
  difficulty: 1 | 2 | 3;
  xpReward: number;
  estimatedReadTime: number;
  triggerConditions: {
    predictionType?: string | null;
    circuitId?: string | null;
    resultType?: string | null;
    tierUnlocked?: string | null;
  };
  content: {
    hook: string;
    sections: LessonSection[];
    quickFact: string;
    relatedLessonIds: string[];
  };
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const LESSONS: Lesson[] = [
  // --- STRATEGY (12) ---
  {
    id: "undercut_101",
    title: "The Undercut",
    category: "strategy",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "pit_stop" },
    content: {
      hook: "A driver pits before the car ahead. That's not a mistake — it's one of F1's most powerful weapons.",
      sections: [
        {
          heading: "What is the Undercut?",
          body: "When a driver pits slightly earlier than their rival, they get fresh tyres first. Those new tyres are significantly faster — giving them a 'free' extra pace window to set purple sectors while the rival is still on older rubber.",
          visual: "undercut_diagram"
        },
        {
          heading: "Why It Works",
          body: "The key is tyre delta — how much faster new tyres are vs worn ones. If that gap is larger than the time it takes to do a pit stop (~22 seconds), the undercut works. At high wear tracks, the delta can be 1.5s per lap.",
          visual: "tyre_delta_graph"
        },
        {
          heading: "When It Fails",
          body: "The undercut backfires when track position is worth more than tyre speed — like Monaco, where overtaking is nearly impossible. Pitting early at Monaco hands your position away.",
        }
      ],
      quickFact: "The most famous undercut in history: 2012 Abu Dhabi GP. Hamilton undercut Räikkönen to win his first race back at McLaren.",
      relatedLessonIds: ["overcut_101", "tyre_deg_101"]
    },
    quiz: {
      question: "At which type of circuit is the undercut LEAST effective?",
      options: [
        "High tyre wear circuits like Barcelona",
        "Street circuits like Monaco where overtaking is hard",
        "High speed circuits like Monza",
        "Wet weather races"
      ],
      correctIndex: 1,
      explanation: "Correct. At Monaco, track position is everything — an early pit hands your place away because passing on track is almost impossible."
    }
  },
  {
    id: "overcut_101",
    title: "The Overcut",
    category: "strategy",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "pit_stop" },
    content: {
      hook: "Staying out while others pit? It's risky, but it's how legends are made.",
      sections: [
        {
          heading: "What is the Overcut?",
          body: "The opposite of the undercut. A driver stays out on old tyres while the car behind pits. They hope to set fast laps in 'clean air' while the rival is stuck in traffic after their stop.",
          visual: "undercut_diagram"
        },
        {
          heading: "When to use it",
          body: "It works best when tyres are hard to warm up (low deg) or when the track is drying. If you can stay faster on old tyres than the rival on cold new ones, you'll emerge ahead.",
        }
      ],
      quickFact: "Sebastian Vettel famously used the overcut to beat Kimi Räikkönen at Monaco 2017.",
      relatedLessonIds: ["undercut_101", "tyre_deg_101"]
    },
    quiz: {
      question: "What is the primary requirement for a successful overcut?",
      options: [
        "High tyre degradation",
        "Setting faster laps on old tyres than the rival on new ones",
        "A slow pit stop from the car behind",
        "Using the DRS"
      ],
      correctIndex: 1,
      explanation: "Exactly. You need to maintain a higher pace on the old rubber than the rival can manage on their fresh (but potentially cold) tyres."
    }
  },
  {
    id: "safety_car_strategy_101",
    title: "Safety Car Strategy",
    category: "strategy",
    difficulty: 1,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { resultType: "safety_car", predictionType: "safety_car" },
    content: {
      hook: "When the lights go yellow, the race resets. It's a 'free' pit stop for some, and a nightmare for others.",
      sections: [
        {
          heading: "The 'Cheap' Pit Stop",
          body: "Under a Safety Car, cars drive slower. Pitting costs you less 'track time' relative to cars on track. A normal stop might lose you 22s; under SC, it might only be 12s.",
        },
        {
          heading: "To Pit or Not to Pit?",
          body: "If you have old tyres, you almost always pit. But if you're the leader, pitting might lose you track position to someone who stays out. It's the ultimate gamble.",
        }
      ],
      quickFact: "The Safety Car was first used in F1 at the 1973 Canadian Grand Prix.",
      relatedLessonIds: ["virtual_safety_car_101", "pit_stop_timing_101"]
    },
    quiz: {
      question: "Why is a pit stop 'cheaper' under a Safety Car?",
      options: [
        "The mechanics work faster",
        "The pit lane speed limit is increased",
        "Cars on track are moving slower, so you lose less relative distance",
        "Fueling is allowed during the stop"
      ],
      correctIndex: 2,
      explanation: "Correct! Because the pack is bunched and moving slowly, the time you spend in the pits represents a smaller gap on the track."
    }
  },
  {
    id: "virtual_safety_car_101",
    title: "Virtual Safety Car (VSC)",
    category: "strategy",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 30,
    triggerConditions: { resultType: "safety_car" },
    content: {
      hook: "No physical car, but the same strategic headache. The VSC is about precision timing.",
      sections: [
        {
          heading: "What is VSC?",
          body: "Introduced after 2014, it forces drivers to stick to a 'delta' time (about 30% slower). It keeps gaps between cars identical while clearing debris.",
        },
        {
          heading: "The VSC Gamble",
          body: "Like the full SC, pitting is cheaper. But VSC can end at any moment. If it ends while you're in the pits, you lose the advantage.",
        }
      ],
      quickFact: "The VSC was inspired by the 'Slow Zone' system used at the 24 Hours of Le Mans.",
      relatedLessonIds: ["safety_car_strategy_101"]
    },
    quiz: {
      question: "What happens to the gaps between cars during a VSC?",
      options: [
        "They are eliminated as cars bunch up",
        "They stay roughly the same",
        "They increase by 50%",
        "They are reset by the stewards"
      ],
      correctIndex: 1,
      explanation: "Correct. Unlike a real Safety Car, the VSC maintains the existing gaps between drivers."
    }
  },
  {
    id: "pit_stop_timing_101",
    title: "Pit Stop Timing",
    category: "strategy",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { predictionType: "pit_stop" },
    content: {
      hook: "Pitting too early is a disaster. Pitting too late is a catastrophe. Timing is everything.",
      sections: [
        {
          heading: "The Window",
          body: "Strategists look for a 'window' — a gap in traffic where the driver can emerge after their stop. Getting stuck behind a slower car ruins your race.",
        },
        {
          heading: "Reactive Pitting",
          body: "Often, teams wait for a rival to pit first. If the rival sets a fast sector, the team must 'cover' them by pitting the next lap to prevent an undercut.",
        }
      ],
      quickFact: "The fastest F1 pit stop ever was 1.80 seconds by McLaren (Qatar 2023).",
      relatedLessonIds: ["undercut_101", "overcut_101"]
    },
    quiz: {
      question: "What is 'covering' a rival in strategy terms?",
      options: [
        "Blocking them on track",
        "Pitting immediately after they do to protect track position",
        "Using the same engine manufacturer",
        "Following them into the gravel trap"
      ],
      correctIndex: 1,
      explanation: "Yes! Pitting right after a rival prevents them from using their fresh tyre advantage to jump ahead of you."
    }
  },
  {
    id: "tyre_delta_101",
    title: "Tyre Delta",
    category: "strategy",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "tyres" },
    content: {
      hook: "Not all rubber is created equal. The 'delta' is the heartbeat of every strategy call.",
      sections: [
        {
          heading: "What is Delta?",
          body: "It's the difference in lap time between two tyre compounds (e.g., Soft vs Medium). Usually, it's between 0.5s and 1.0s per lap.",
          visual: "tyre_delta_graph"
        },
        {
          heading: "The Trade-off",
          body: "A Soft tyre might be 0.8s faster (the delta), but it might last 10 fewer laps. Strategists calculate if that extra speed is worth the extra pit stop.",
        }
      ],
      quickFact: "Pirelli provides the 'expected delta' to teams before every race weekend.",
      relatedLessonIds: ["compound_overview_101", "tyre_deg_101"]
    },
    quiz: {
      question: "If the Soft-Medium delta is 1s, and a pit stop costs 25s, how many laps must the Soft tyre be used to 'pay' for the stop?",
      options: [
        "10 laps",
        "25 laps",
        "5 laps",
        "It never pays off"
      ],
      correctIndex: 1,
      explanation: "Correct. 25 laps at 1s faster per lap equals the 25s lost in the pits."
    }
  },
  {
    id: "track_position_vs_tyre_speed_101",
    title: "Position vs Speed",
    category: "strategy",
    difficulty: 2,
    xpReward: 25,
    estimatedReadTime: 45,
    triggerConditions: { circuitId: "monaco", predictionType: "winner" },
    content: {
      hook: "Would you rather be 1st on dead tyres, or 5th on brand new ones? The answer depends on the track.",
      sections: [
        {
          heading: "The Monaco Rule",
          body: "At tracks where overtaking is hard (Monaco, Singapore, Hungary), track position is king. You stay out as long as possible, even if you're slow.",
        },
        {
          heading: "The Spa Rule",
          body: "At tracks with long straights (Spa, Monza, Baku), tyre speed wins. A car that is 2s faster per lap will easily breeze past the leader.",
        }
      ],
      quickFact: "Daniel Ricciardo won Monaco 2018 with a broken MGU-K, being 5s slower per lap, because track position is so dominant there.",
      relatedLessonIds: ["undercut_101", "drs_train_101"]
    },
    quiz: {
      question: "At which track is track position MOST valuable?",
      options: [
        "Monza",
        "Spa-Francorchamps",
        "Monaco",
        "Silverstone"
      ],
      correctIndex: 2,
      explanation: "Spot on. Monaco is the hardest track to overtake on, making your place on the road more important than your tyre condition."
    }
  },
  {
    id: "two_stop_vs_one_stop_101",
    title: "1-Stop vs 2-Stop",
    category: "strategy",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { circuitId: "suzuka", predictionType: "pit_stop" },
    content: {
      hook: "The classic F1 dilemma. Do you go slow and steady, or fast and frequent?",
      sections: [
        {
          heading: "The 1-Stop",
          body: "You save 20-25 seconds by not pitting. But you have to drive slower to make the tyres last, and you're vulnerable at the end of the race.",
        },
        {
          heading: "The 2-Stop",
          body: "You're faster on every lap because you can push the tyres harder. But you have to overtake the 1-stoppers on track.",
        }
      ],
      quickFact: "Michael Schumacher famously won the 2004 French GP using a 4-stop strategy!",
      relatedLessonIds: ["tyre_deg_101", "fuel_effect_on_pace_101"]
    },
    quiz: {
      question: "When is a 2-stop strategy usually preferred?",
      options: [
        "When tyre degradation is very high",
        "When overtaking is impossible",
        "When the pit lane is very long",
        "During a rainstorm"
      ],
      correctIndex: 0,
      explanation: "Correct. If tyres wear out quickly, the time gained from fresh rubber outweighs the time lost in an extra pit stop."
    }
  },
  {
    id: "fuel_effect_on_pace_101",
    title: "Fuel Effect",
    category: "strategy",
    difficulty: 3,
    xpReward: 30,
    estimatedReadTime: 60,
    triggerConditions: { resultType: "fastest_lap" },
    content: {
      hook: "F1 cars get faster as the race goes on. Not because the drivers try harder, but because the cars get lighter.",
      sections: [
        {
          heading: "Weight is Lap Time",
          body: "10kg of fuel costs about 0.3s per lap. At the start, cars carry 100kg of fuel — making them 3 seconds slower than they are at the finish.",
        },
        {
          heading: "The Crossover",
          body: "Strategists calculate the 'crossover' — when the gain from losing fuel weight is offset by the loss from tyre wear. This dictates the fastest lap attempts.",
        }
      ],
      quickFact: "Refuelling was banned in 2010 to encourage more on-track overtaking and strategic variety.",
      relatedLessonIds: ["tyre_deg_101", "fastest_lap_point_101"]
    },
    quiz: {
      question: "Why are the fastest laps of the race usually set in the final 3 laps?",
      options: [
        "The track is cleanest",
        "The car is at its lightest fuel load",
        "Drivers are more motivated",
        "The sun is lower"
      ],
      correctIndex: 1,
      explanation: "Exactly. With almost no fuel left, the car is at its absolute lightest and most agile."
    }
  },
  {
    id: "drs_train_101",
    title: "The DRS Train",
    category: "strategy",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { predictionType: "winner" },
    content: {
      hook: "A strategist's worst nightmare. A line of cars, all with their wings open, going nowhere.",
      sections: [
        {
          heading: "What is a DRS Train?",
          body: "When a group of cars are all within 1s of each other. Everyone gets DRS, so nobody has a speed advantage to overtake. The leader of the train is the 'bottleneck'.",
        },
        {
          heading: "Breaking the Train",
          body: "To escape, you either need a massive tyre advantage or you have to use the undercut to jump the whole group in the pits.",
        }
      ],
      quickFact: "The 'Trulli Train' was a famous pre-DRS phenomenon named after Jarno Trulli's defensive driving.",
      relatedLessonIds: ["drs_explained_101", "undercut_101"]
    },
    quiz: {
      question: "Why is it hard to overtake in a DRS train?",
      options: [
        "The cars are too wide",
        "Everyone has the same top speed boost from DRS",
        "The stewards forbid it",
        "The air is too clean"
      ],
      correctIndex: 1,
      explanation: "Correct. If the car you're attacking also has DRS from the car in front, your relative speed advantage is zero."
    }
  },
  {
    id: "reactive_vs_proactive_strategy_101",
    title: "Reactive vs Proactive",
    category: "strategy",
    difficulty: 3,
    xpReward: 30,
    estimatedReadTime: 60,
    triggerConditions: { predictionType: "winner" },
    content: {
      hook: "Do you lead the dance, or follow the steps? Strategy is a game of chess at 200mph.",
      sections: [
        {
          heading: "Proactive Strategy",
          body: "You pit early to force others to react. You take the risk of traffic to get the 'clean air' advantage. This is how underdogs win.",
        },
        {
          heading: "Reactive Strategy",
          body: "The leader's strategy. You wait for others to move, then 'cover' them. It's safer, but you can be vulnerable to a perfectly timed undercut.",
        }
      ],
      quickFact: "Red Bull is widely considered the most 'proactive' strategic team in the modern era.",
      relatedLessonIds: ["undercut_101", "pit_stop_timing_101"]
    },
    quiz: {
      question: "Which strategy does the race leader usually employ?",
      options: [
        "Proactive (pitting first)",
        "Reactive (covering the rivals)",
        "Random",
        "No strategy"
      ],
      correctIndex: 1,
      explanation: "Yes. The leader has the most to lose, so they usually wait for rivals to move and then mirror them to maintain the gap."
    }
  },
  {
    id: "double_stack_pitstop_101",
    title: "The Double Stack",
    category: "strategy",
    difficulty: 2,
    xpReward: 25,
    estimatedReadTime: 45,
    triggerConditions: { predictionType: "pit_stop" },
    content: {
      hook: "Two cars, one pit box, zero room for error. The double stack is the ultimate team flex.",
      sections: [
        {
          heading: "What is a Double Stack?",
          body: "When a team pits both cars on the same lap, one right after the other. It usually happens during a Safety Car when pitting is 'cheap'.",
        },
        {
          heading: "The Risk",
          body: "The second car has to wait for the first to finish. If the first stop is slow, the second driver loses precious seconds. It requires perfect synchronization.",
        }
      ],
      quickFact: "Mercedes performed a flawless double stack at the 2019 Chinese GP to secure a 1-2 finish.",
      relatedLessonIds: ["safety_car_strategy_101", "pit_stop_timing_101"]
    },
    quiz: {
      question: "When is a double stack most commonly seen?",
      options: [
        "At the start of the race",
        "Under a Safety Car",
        "When a driver is angry",
        "In the final lap"
      ],
      correctIndex: 1,
      explanation: "Correct. When a Safety Car comes out, both drivers want to pit immediately to take advantage of the 'cheap' stop."
    }
  },

  // --- TYRES (8) ---
  {
    id: "compound_overview_101",
    title: "Tyre Compounds",
    category: "tyres",
    difficulty: 1,
    xpReward: 10,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "tyres" },
    content: {
      hook: "Red, Yellow, White. It's not just a color code — it's the difference between winning and spinning.",
      sections: [
        {
          heading: "The Three Musketeers",
          body: "Pirelli brings three dry compounds to every race: Soft (Red), Medium (Yellow), and Hard (White).",
          visual: "compound_comparison"
        },
        {
          heading: "The Rule of Two",
          body: "Every driver MUST use at least two different dry compounds during a race (unless it rains). This forces at least one pit stop.",
        }
      ],
      quickFact: "Pirelli actually makes 6 different 'C' compounds (C0 to C5), but only 3 are chosen for each race.",
      relatedLessonIds: ["soft_tyre_101", "medium_tyre_101", "hard_tyre_101"]
    },
    quiz: {
      question: "How many different dry compounds must a driver use in a dry race?",
      options: ["One", "Two", "Three", "As many as they want"],
      correctIndex: 1,
      explanation: "Correct! The regulations mandate the use of at least two different specifications of dry-weather tyres."
    }
  },
  {
    id: "soft_tyre_101",
    title: "The Soft Tyre",
    category: "tyres",
    difficulty: 1,
    xpReward: 10,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "tyres" },
    content: {
      hook: "Maximum grip, minimum life. The Soft tyre is the qualifying king.",
      sections: [
        {
          heading: "Qualifying Hero",
          body: "The Soft compound is the fastest. It heats up quickly and provides massive grip for one or two 'flying' laps.",
        },
        {
          heading: "The 'Cliff'",
          body: "In a race, Softs wear out fast. They are used for short opening stints or late-race charges when the car is light.",
        }
      ],
      quickFact: "The Soft tyre is marked with Red sidewalls.",
      relatedLessonIds: ["compound_overview_101", "tyre_cliff_101"]
    },
    quiz: {
      question: "What is the main advantage of the Soft tyre?",
      options: ["Durability", "Maximum grip and speed", "Wet weather performance", "Lower cost"],
      correctIndex: 1,
      explanation: "Exactly. Softs are all about raw pace, at the expense of longevity."
    }
  },
  {
    id: "medium_tyre_101",
    title: "The Medium Tyre",
    category: "tyres",
    difficulty: 1,
    xpReward: 10,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "tyres" },
    content: {
      hook: "The versatile middle child. The Medium is the backbone of most race strategies.",
      sections: [
        {
          heading: "The Best of Both Worlds",
          body: "Faster than the Hard, but more durable than the Soft. It's the 'default' choice for starting a race.",
        },
        {
          heading: "Strategic Flexibility",
          body: "Starting on Mediums allows a driver to stay out longer than Soft-starters, giving them more options if a Safety Car appears.",
        }
      ],
      quickFact: "The Medium tyre is marked with Yellow sidewalls.",
      relatedLessonIds: ["compound_overview_101", "soft_tyre_101"]
    },
    quiz: {
      question: "Why do many top drivers prefer to start on Mediums?",
      options: ["They are the prettiest color", "They offer more strategic flexibility", "They are mandatory for the start", "They make the car lighter"],
      correctIndex: 1,
      explanation: "Correct. Mediums last longer than Softs, allowing for a wider 'pit window'."
    }
  },
  {
    id: "hard_tyre_101",
    title: "The Hard Tyre",
    category: "tyres",
    difficulty: 1,
    xpReward: 10,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "tyres" },
    content: {
      hook: "The marathon runner. The Hard tyre is for the long game.",
      sections: [
        {
          heading: "Built to Last",
          body: "The slowest compound, but it can sometimes last half the race distance. It's essential for 1-stop strategies.",
        },
        {
          heading: "Warm-up Issues",
          body: "Because the rubber is tougher, it takes longer to reach its 'operating window'. Drivers are very vulnerable on the first lap after a pit stop.",
        }
      ],
      quickFact: "The Hard tyre is marked with White sidewalls.",
      relatedLessonIds: ["compound_overview_101", "medium_tyre_101"]
    },
    quiz: {
      question: "What is the biggest challenge when using Hard tyres?",
      options: ["They wear out too fast", "They are hard to warm up", "They are illegal in qualifying", "They increase fuel consumption"],
      correctIndex: 1,
      explanation: "Yes. Getting them up to temperature can be tricky, especially in cool conditions."
    }
  },
  {
    id: "intermediate_tyre_101",
    title: "Intermediate Tyres",
    category: "tyres",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 30,
    triggerConditions: { resultType: "weather" },
    content: {
      hook: "When the track is damp but not flooded, 'Inters' are the only way to stay on the road.",
      sections: [
        {
          heading: "Clearing Water",
          body: "Intermediates have grooves to disperse water (about 30 liters per second at 300kph). They work best on a damp track with no standing water.",
        },
        {
          heading: "The Crossover",
          body: "Drivers look for the 'crossover point' — when the track is dry enough for slicks, or wet enough for full wets.",
        }
      ],
      quickFact: "Intermediate tyres are marked with Green sidewalls.",
      relatedLessonIds: ["wet_tyre_101"]
    },
    quiz: {
      question: "When should a driver switch to Intermediate tyres?",
      options: ["When it's sunny", "When the track is damp with light rain", "When there is heavy standing water", "Only in the pits"],
      correctIndex: 1,
      explanation: "Correct. Inters are for 'in-between' conditions — damp but not soaked."
    }
  },
  {
    id: "wet_tyre_101",
    title: "Full Wet Tyres",
    category: "tyres",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 30,
    triggerConditions: { resultType: "weather" },
    content: {
      hook: "The extreme weather specialists. Full Wets can clear a swimming pool's worth of water in seconds.",
      sections: [
        {
          heading: "Anti-Aquaplaning",
          body: "Full Wets have deep treads to clear up to 85 liters of water per second. They prevent 'aquaplaning' — when the car slides on top of the water.",
        },
        {
          heading: "The Blue Wall",
          body: "Marked with Blue sidewalls, these tyres are only used in heavy rain. On a drying track, they overheat and disintegrate almost instantly.",
        }
      ],
      quickFact: "Full Wet tyres have a larger diameter than slicks to increase the car's ride height and avoid 'bottoming out' on water.",
      relatedLessonIds: ["intermediate_tyre_101"]
    },
    quiz: {
      question: "What is aquaplaning?",
      options: ["A type of pit stop", "When the car loses contact with the track and slides on a layer of water", "A fuel saving technique", "Overtaking in the rain"],
      correctIndex: 1,
      explanation: "Exactly. It's incredibly dangerous as the driver loses all steering and braking control."
    }
  },
  {
    id: "tyre_deg_101",
    title: "Tyre Degradation",
    category: "tyres",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { predictionType: "tyres" },
    content: {
      hook: "Tyres don't just wear out — they 'degrade'. Understanding the difference is key to F1 strategy.",
      sections: [
        {
          heading: "Thermal vs Mechanical",
          body: "Mechanical wear is the rubber physically scrubbing off. Thermal degradation is the tyre losing grip because it got too hot and the chemical structure changed.",
        },
        {
          heading: "Managing the Deg",
          body: "Drivers 'manage' tyres by not sliding in corners and avoiding wheelspin. This keeps temperatures stable and extends the tyre's life.",
        }
      ],
      quickFact: "High track temperatures can increase tyre degradation by 50% or more.",
      relatedLessonIds: ["tyre_cliff_101", "tyre_delta_101"]
    },
    quiz: {
      question: "What is 'thermal degradation'?",
      options: ["The tyre melting", "Loss of grip due to overheating the rubber's chemical structure", "The tyre getting too cold", "A type of engine failure"],
      correctIndex: 1,
      explanation: "Correct. Once a tyre 'cooks', it never quite regains its original grip level."
    }
  },
  {
    id: "tyre_cliff_101",
    title: "The Tyre Cliff",
    category: "tyres",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "tyres" },
    content: {
      hook: "One lap you're fast, the next you're 3 seconds slower. You've just hit 'The Cliff'.",
      sections: [
        {
          heading: "Sudden Death",
          body: "Tyre performance isn't a straight line. It's a curve that suddenly drops off. When the usable rubber is gone, grip disappears instantly.",
        },
        {
          heading: "The Strategist's Fear",
          body: "Hitting the cliff before your scheduled pit stop can lose you 10 seconds in a single lap, ruining an undercut attempt.",
        }
      ],
      quickFact: "The term 'The Cliff' became famous during the early years of Pirelli's high-degradation tyres in 2011.",
      relatedLessonIds: ["tyre_deg_101"]
    },
    quiz: {
      question: "What happens when a driver 'hits the cliff'?",
      options: ["They crash into a wall", "Their lap times drop significantly and suddenly", "They get a puncture", "They win the race"],
      correctIndex: 1,
      explanation: "Yes. It's a sudden, dramatic loss of performance that requires an immediate pit stop."
    }
  },

  // --- REGULATIONS (6) ---
  {
    id: "points_system_101",
    title: "The Points System",
    category: "regulations",
    difficulty: 1,
    xpReward: 10,
    estimatedReadTime: 30,
    triggerConditions: { tierUnlocked: "Rookie" },
    content: {
      hook: "25 for the win, but every point counts in the fight for the championship.",
      sections: [
        {
          heading: "The Top 10",
          body: "Points are awarded to the top 10 finishers: 25, 18, 15, 12, 10, 8, 6, 4, 2, 1.",
          visual: "points_table"
        },
        {
          heading: "Fastest Lap Bonus",
          body: "One extra point is given for the fastest lap, but ONLY if that driver finishes in the top 10.",
        }
      ],
      quickFact: "Until 1960, only the top 5 finishers received points.",
      relatedLessonIds: ["fastest_lap_point_101"]
    },
    quiz: {
      question: "How many points does the race winner receive?",
      options: ["10", "20", "25", "50"],
      correctIndex: 2,
      explanation: "Correct! 25 points has been the standard for a win since 2010."
    }
  },
  {
    id: "grid_penalties_101",
    title: "Grid Penalties",
    category: "regulations",
    difficulty: 2,
    xpReward: 15,
    estimatedReadTime: 45,
    triggerConditions: { resultType: "penalty" },
    content: {
      hook: "Qualify 1st, start 20th. Grid penalties are the 'hidden' factor in every race weekend.",
      sections: [
        {
          heading: "Why Penalties?",
          body: "Penalties are usually given for changing engine parts beyond the allowed limit, or for gearbox changes. They can also be given for driving infractions in previous sessions.",
        },
        {
          heading: "The Shuffle",
          body: "Penalties are applied to the qualifying result. If multiple drivers have penalties, the math to determine the final grid can get very complicated!",
        }
      ],
      quickFact: "At the 2015 Italian GP, penalties were so numerous that the grid was only finalized hours after qualifying.",
      relatedLessonIds: ["parc_ferme_101", "power_unit_components_101"]
    },
    quiz: {
      question: "What is the most common reason for a grid penalty?",
      options: ["Speeding in the pits", "Exceeding the allowed number of engine components", "Overtaking under yellow flags", "Wearing the wrong helmet"],
      correctIndex: 1,
      explanation: "Correct. Teams are limited to a set number of Power Unit parts per season to control costs."
    }
  },
  {
    id: "drs_explained_101",
    title: "DRS Explained",
    category: "regulations",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "winner" },
    content: {
      hook: "Drag Reduction System. The 'magic button' that makes overtaking possible.",
      sections: [
        {
          heading: "How it Works",
          body: "The driver opens a flap in the rear wing. This reduces drag, increasing top speed by about 10-12kph.",
          visual: "drs_zone"
        },
        {
          heading: "The 1-Second Rule",
          body: "You can only use DRS if you are within 1 second of the car ahead at the 'Detection Point'. It's only allowed in specific 'DRS Zones'.",
        }
      ],
      quickFact: "DRS was introduced in 2011 to solve the problem of cars being unable to follow each other closely.",
      relatedLessonIds: ["drs_train_101", "downforce_vs_drag_101"]
    },
    quiz: {
      question: "What is the distance required to activate DRS?",
      options: ["0.5 seconds", "1.0 second", "2.0 seconds", "Any distance"],
      correctIndex: 1,
      explanation: "Exactly. You must be within one second of the car in front to get the boost."
    }
  },
  {
    id: "blue_flag_101",
    title: "The Blue Flag",
    category: "regulations",
    difficulty: 1,
    xpReward: 10,
    estimatedReadTime: 30,
    triggerConditions: { resultType: "dnf" },
    content: {
      hook: "Get out of the way! The blue flag is the signal that the leaders are coming through.",
      sections: [
        {
          heading: "Lapping Cars",
          body: "When a faster car is about to lap a slower one, the slower car is shown a blue flag. They must allow the faster car to pass at the earliest opportunity.",
        },
        {
          heading: "The 3-Flag Rule",
          body: "If a driver ignores three blue flags, they receive a penalty. It's about ensuring the lead battle isn't affected by backmarkers.",
        }
      ],
      quickFact: "Sebastian Vettel's 'Blue Flag!' radio rants became a famous F1 meme.",
      relatedLessonIds: ["points_system_101"]
    },
    quiz: {
      question: "What does a blue flag mean?",
      options: ["The race is over", "There is danger ahead", "A faster car is trying to lap you", "You have a penalty"],
      correctIndex: 2,
      explanation: "Correct. It's a signal to let the faster, lapping car through."
    }
  },
  {
    id: "track_limits_101",
    title: "Track Limits",
    category: "regulations",
    difficulty: 2,
    xpReward: 15,
    estimatedReadTime: 45,
    triggerConditions: { resultType: "penalty" },
    content: {
      hook: "Four wheels off the white line? That's a lap time deleted.",
      sections: [
        {
          heading: "The White Line",
          body: "The white lines define the track. If all four wheels cross the line, the driver has exceeded track limits. In qualifying, the lap is deleted.",
        },
        {
          heading: "The 3-Strike Rule",
          body: "In a race, drivers get two warnings. The third 'strike' usually results in a 5-second time penalty. It's a constant battle for drivers to stay on the edge.",
        }
      ],
      quickFact: "At the 2023 Austrian GP, over 1,200 track limit violations were recorded!",
      relatedLessonIds: ["grid_penalties_101"]
    },
    quiz: {
      question: "How many wheels must stay within the white lines?",
      options: ["One", "Two", "Three", "At least one"],
      correctIndex: 3,
      explanation: "Correct. As long as any part of one wheel is touching the white line, the driver is considered 'on track'."
    }
  },
  {
    id: "parc_ferme_101",
    title: "Parc Fermé",
    category: "regulations",
    difficulty: 3,
    xpReward: 25,
    estimatedReadTime: 45,
    triggerConditions: { resultType: "penalty" },
    content: {
      hook: "Qualifying starts, and the garage doors 'lock'. Welcome to Parc Fermé.",
      sections: [
        {
          heading: "No Changes Allowed",
          body: "From the moment the car leaves the pits in Qualifying, teams cannot change the setup (suspension, wings, etc.). This prevents teams from building 'Qualifying Specials'.",
        },
        {
          heading: "The Penalty",
          body: "If a team breaks Parc Fermé to change a part or setup, the driver must start the race from the Pit Lane.",
        }
      ],
      quickFact: "Parc Fermé is French for 'Closed Park'.",
      relatedLessonIds: ["grid_penalties_101"]
    },
    quiz: {
      question: "When does Parc Fermé begin?",
      options: ["At the start of the race", "When the car leaves the pits for Qualifying", "On Friday morning", "After the podium ceremony"],
      correctIndex: 1,
      explanation: "Exactly. Once qualifying begins, the car's setup is effectively frozen."
    }
  },

  // --- 2026 SPECIFIC (6) ---
  {
    id: "active_aero_101",
    title: "2026 Active Aero",
    category: "2026",
    difficulty: 2,
    xpReward: 25,
    estimatedReadTime: 45,
    triggerConditions: { tierUnlocked: "Engineer" },
    content: {
      hook: "The wings are moving! 2026 introduces 'Active Aerodynamics' to balance speed and efficiency.",
      sections: [
        {
          heading: "X-Mode and Z-Mode",
          body: "Drivers can switch between 'Z-Mode' (high downforce for corners) and 'X-Mode' (low drag for straights). Both the front and rear wings move.",
          visual: "active_aero_demo"
        },
        {
          heading: "Why Active?",
          body: "Because the 2026 engines have less power on straights, the cars need to be 'slippery' to maintain high top speeds.",
        }
      ],
      quickFact: "This is the first time in F1 history that front wings will be active during a lap.",
      relatedLessonIds: ["downforce_vs_drag_101", "new_pu_formula_101"]
    },
    quiz: {
      question: "What is 'X-Mode' in the 2026 regulations?",
      options: ["Maximum downforce mode", "Low drag mode for straights", "A secret engine setting", "A mode for driving in the rain"],
      correctIndex: 1,
      explanation: "Correct. X-Mode flattens the wings to reduce drag and increase top speed."
    }
  },
  {
    id: "overtake_mode_101",
    title: "Manual Overtake Mode",
    category: "2026",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { predictionType: "winner" },
    content: {
      hook: "DRS is gone, Manual Overtake is in. The 2026 battle is all about energy management.",
      sections: [
        {
          heading: "The Boost",
          body: "Instead of opening a wing, the 2026 'Overtake Mode' gives the following car an extra burst of electrical power (up to 350kW) to help them pass.",
        },
        {
          heading: "Energy Strategy",
          body: "Drivers have a limited 'bucket' of energy. Using the boost to attack means you might have less to defend later in the lap.",
        }
      ],
      quickFact: "This system is similar to the 'Push-to-Pass' used in IndyCar.",
      relatedLessonIds: ["boost_mode_101", "recharge_mode_101"]
    },
    quiz: {
      question: "How does the 2026 Overtake Mode differ from DRS?",
      options: ["It uses wings", "It provides extra electrical power instead of reducing drag", "It's only for the leader", "It's active for the whole race"],
      correctIndex: 1,
      explanation: "Correct. It's a power-based boost rather than an aerodynamic one."
    }
  },
  {
    id: "boost_mode_101",
    title: "Boost Mode",
    category: "2026",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 30,
    triggerConditions: { predictionType: "winner" },
    content: {
      hook: "Unleash the lightning. Boost Mode is where the 2026 Power Unit shows its true strength.",
      sections: [
        {
          heading: "Electrical Might",
          body: "The 2026 cars get 50% of their power from electricity. Boost Mode maximizes this output for short bursts of extreme acceleration.",
        },
        {
          heading: "Tactical Use",
          body: "Drivers use it out of slow corners to get a jump on rivals or to defend against an attacking car's Overtake Mode.",
        }
      ],
      quickFact: "The 2026 electric motor (MGU-K) is nearly 3 times more powerful than the 2024 version.",
      relatedLessonIds: ["overtake_mode_101", "recharge_mode_101"]
    },
    quiz: {
      question: "What percentage of power comes from electricity in 2026?",
      options: ["10%", "25%", "50%", "100%"],
      correctIndex: 2,
      explanation: "Correct! The 2026 formula is a 50/50 split between the internal combustion engine and the electric motor."
    }
  },
  {
    id: "recharge_mode_101",
    title: "Recharge Mode",
    category: "2026",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { predictionType: "winner" },
    content: {
      hook: "What goes up must come down. To boost, you first have to harvest.",
      sections: [
        {
          heading: "Harvesting Energy",
          body: "Under braking, the electric motor acts as a generator, 'harvesting' energy back into the battery. This is called 'Regenerative Braking'.",
        },
        {
          heading: "The 'Lift and Coast'",
          body: "Drivers may 'lift' off the throttle early to maximize harvesting. This makes them slower for a lap but gives them a full battery for an attack later.",
        }
      ],
      quickFact: "In 2026, harvesting is so important that cars will actually 'brake' using the electric motor more than the traditional discs.",
      relatedLessonIds: ["boost_mode_101", "overtake_mode_101"]
    },
    quiz: {
      question: "What is 'harvesting' in F1?",
      options: ["Collecting data", "Converting braking energy back into electricity for the battery", "Picking up rubber from the track", "A post-race celebration"],
      correctIndex: 1,
      explanation: "Correct. It's the process of refilling the battery using the car's kinetic energy."
    }
  },
  {
    id: "new_pu_formula_101",
    title: "The 2026 Power Unit",
    category: "2026",
    difficulty: 3,
    xpReward: 30,
    estimatedReadTime: 60,
    triggerConditions: { predictionType: "dnf" },
    content: {
      hook: "Simpler, greener, faster. The 2026 Power Unit is a masterpiece of engineering.",
      sections: [
        {
          heading: "No More MGU-H",
          body: "The complex Heat Generator (MGU-H) is gone. This makes the engines cheaper and easier for new manufacturers like Audi and Ford to build.",
        },
        {
          heading: "100% Sustainable Fuel",
          body: "The internal combustion engine will run on fully sustainable synthetic fuels, making F1 carbon neutral at the source.",
        }
      ],
      quickFact: "The 2026 engines will still be 1.6-liter V6 turbos, but with a massive increase in electrical output.",
      relatedLessonIds: ["power_unit_components_101", "cadillac_audi_entry_101"]
    },
    quiz: {
      question: "Which major component is being removed from the 2026 Power Unit?",
      options: ["The Turbocharger", "The MGU-K", "The MGU-H", "The Battery"],
      correctIndex: 2,
      explanation: "Correct. The MGU-H was deemed too complex and expensive, so it's being removed for 2026."
    }
  },
  {
    id: "cadillac_audi_entry_101",
    title: "Audi & Cadillac",
    category: "2026",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 30,
    triggerConditions: { tierUnlocked: "Rookie" },
    content: {
      hook: "New giants enter the ring. 2026 sees the arrival of Audi and Cadillac to the F1 grid.",
      sections: [
        {
          heading: "Audi's Factory Team",
          body: "Audi has taken over the Sauber team to create a full 'Works' entry, building both the chassis and the engine in-house.",
        },
        {
          heading: "Cadillac (GM) Entry",
          body: "General Motors is entering F1 with the Cadillac brand, initially partnering with Andretti to bring an American powerhouse to the grid.",
        }
      ],
      quickFact: "Audi's F1 engine project is based in Neuburg, Germany, while Cadillac's is in Charlotte, USA.",
      relatedLessonIds: ["new_pu_formula_101"]
    },
    quiz: {
      question: "Which team did Audi take over to enter F1?",
      options: ["Williams", "Sauber", "Haas", "McLaren"],
      correctIndex: 1,
      explanation: "Correct. Audi acquired Sauber to form the foundation of their 2026 entry."
    }
  },

  // --- CARS & TECH (4) ---
  {
    id: "downforce_vs_drag_101",
    title: "Downforce vs Drag",
    category: "cars",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { circuitId: "monza" },
    content: {
      hook: "The eternal struggle of F1 design. Do you want to be fast in the corners or fast on the straights?",
      sections: [
        {
          heading: "Downforce: The Grip",
          body: "Wings push the car into the ground, allowing it to take corners at incredible speeds. But wings also create 'Drag'.",
        },
        {
          heading: "Drag: The Resistance",
          body: "Drag is the air pushing back against the car. More wing = more downforce = more drag = lower top speed.",
        }
      ],
      quickFact: "At Monza, teams use 'skinny' wings to minimize drag, reaching speeds over 350kph.",
      relatedLessonIds: ["drs_explained_101", "floor_vs_wings_101"]
    },
    quiz: {
      question: "What is the main downside of having high downforce?",
      options: ["The car is too light", "Increased air resistance (Drag) which lowers top speed", "The engine gets too hot", "The driver gets dizzy"],
      correctIndex: 1,
      explanation: "Correct. It's a trade-off: you gain cornering speed but lose straight-line speed."
    }
  },
  {
    id: "dirty_air_101",
    title: "Dirty Air",
    category: "cars",
    difficulty: 2,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { predictionType: "winner" },
    content: {
      hook: "The 'invisible wall'. Dirty air is why following another car is so difficult.",
      sections: [
        {
          heading: "Wake Turbulence",
          body: "An F1 car leaves a 'wake' of turbulent, low-pressure air behind it. This 'dirty air' provides less grip for the car following, causing it to slide and overheat its tyres.",
        },
        {
          heading: "Ground Effect Solution",
          body: "Modern F1 cars use 'Ground Effect' (under-car tunnels) to generate downforce, which creates a cleaner wake and allows closer racing.",
        }
      ],
      quickFact: "In 2021, cars lost 35% of their downforce when following 20 meters behind. In 2024, that loss is reduced to about 18%.",
      relatedLessonIds: ["floor_vs_wings_101", "drs_explained_101"]
    },
    quiz: {
      question: "What is 'Dirty Air'?",
      options: ["Smog from the exhaust", "Turbulent air left behind a car that reduces grip for the car following", "Air that is literally dusty", "A type of fuel mixture"],
      correctIndex: 1,
      explanation: "Exactly. It's the turbulent wake that makes it hard for the following car's wings to work properly."
    }
  },
  {
    id: "floor_vs_wings_101",
    title: "Floor vs Wings",
    category: "cars",
    difficulty: 3,
    xpReward: 30,
    estimatedReadTime: 60,
    triggerConditions: { predictionType: "winner" },
    content: {
      hook: "The real magic happens where you can't see it. The floor is an F1 car's most powerful weapon.",
      sections: [
        {
          heading: "Ground Effect",
          body: "The floor of a modern F1 car acts like a giant wing. It sucks the car to the ground using 'Venturi Tunnels'. This generates massive downforce with very little drag.",
        },
        {
          heading: "The Wings' Job",
          body: "Wings are used to 'balance' the car and direct air around the tyres. They are easier to adjust than the floor, but less efficient.",
        }
      ],
      quickFact: "The floor generates about 60% of a modern F1 car's total downforce.",
      relatedLessonIds: ["downforce_vs_drag_101", "dirty_air_101"]
    },
    quiz: {
      question: "Which part of the car generates the most downforce?",
      options: ["The Front Wing", "The Rear Wing", "The Floor", "The Tyres"],
      correctIndex: 2,
      explanation: "Correct. The under-car floor is the primary source of grip in modern 'Ground Effect' F1 cars."
    }
  },
  {
    id: "power_unit_components_101",
    title: "Power Unit 101",
    category: "cars",
    difficulty: 3,
    xpReward: 30,
    estimatedReadTime: 60,
    triggerConditions: { predictionType: "dnf" },
    content: {
      hook: "It's not just an engine. It's a 'Power Unit' — a complex hybrid system with six main parts.",
      sections: [
        {
          heading: "The ICE and Turbo",
          body: "The heart is the 1.6L V6 Internal Combustion Engine (ICE) and the Turbocharger (TC) which boosts its power.",
        },
        {
          heading: "The Hybrid System",
          body: "The MGU-K (Kinetic) harvests energy from braking. The MGU-H (Heat) harvests energy from the exhaust. All this is stored in the Energy Store (ES) battery.",
        }
      ],
      quickFact: "An F1 Power Unit is over 50% thermally efficient — the most efficient engines on the planet.",
      relatedLessonIds: ["new_pu_formula_101", "recharge_mode_101"]
    },
    quiz: {
      question: "What does the MGU-K do?",
      options: ["Cools the engine", "Harvests energy from braking", "Controls the steering", "Changes the gears"],
      correctIndex: 1,
      explanation: "Correct. The MGU-K (Motor Generator Unit - Kinetic) recovers energy that would otherwise be lost as heat during braking."
    }
  },

  // --- HISTORY (4) ---
  {
    id: "senna_prost_rivalry_101",
    title: "Senna vs Prost",
    category: "history",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 45,
    triggerConditions: { tierUnlocked: "Rookie" },
    content: {
      hook: "The greatest rivalry in sports history. Two geniuses, one team, and a war that defined F1.",
      sections: [
        {
          heading: "The Clash of Styles",
          body: "Ayrton Senna was raw speed and emotion. Alain Prost was 'The Professor' — calculating, smooth, and strategic. Their time as teammates at McLaren was explosive.",
        },
        {
          heading: "Suzuka Showdowns",
          body: "The championship was decided by collisions between the two at the Japanese Grand Prix in both 1989 and 1990. It remains the most controversial period in F1 history.",
        }
      ],
      quickFact: "In 1988, Senna and Prost won 15 out of 16 races for McLaren.",
      relatedLessonIds: ["schumacher_era_101"]
    },
    quiz: {
      question: "What was Alain Prost's nickname?",
      options: ["The Rain Master", "The Professor", "The Flying Finn", "The Red Baron"],
      correctIndex: 1,
      explanation: "Correct. He was called 'The Professor' for his intellectual and strategic approach to racing."
    }
  },
  {
    id: "schumacher_era_101",
    title: "The Schumacher Era",
    category: "history",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 45,
    triggerConditions: { tierUnlocked: "Rookie" },
    content: {
      hook: "Red dominance. Michael Schumacher and Ferrari rewrote the record books in the early 2000s.",
      sections: [
        {
          heading: "Five in a Row",
          body: "Schumacher won five consecutive championships with Ferrari from 2000 to 2004. He brought a new level of fitness and technical detail to the sport.",
        },
        {
          heading: "The Dream Team",
          body: "Alongside Jean Todt and Ross Brawn, Schumacher built a team that was virtually unbeatable, setting records that stood for nearly 20 years.",
        }
      ],
      quickFact: "Schumacher won the 2002 title with 6 races still remaining — a record that still stands.",
      relatedLessonIds: ["senna_prost_rivalry_101", "2021_championship_101"]
    },
    quiz: {
      question: "How many championships did Schumacher win in total?",
      options: ["5", "7", "8", "10"],
      correctIndex: 1,
      explanation: "Correct. He won 7 titles (2 with Benetton, 5 with Ferrari), a record later equaled by Lewis Hamilton."
    }
  },
  {
    id: "2021_championship_101",
    title: "2021: Hamilton vs Verstappen",
    category: "history",
    difficulty: 1,
    xpReward: 15,
    estimatedReadTime: 45,
    triggerConditions: { resultType: "winner" },
    content: {
      hook: "A season for the ages. 22 races, two titans, and a final lap that changed everything.",
      sections: [
        {
          heading: "Level on Points",
          body: "After 21 races, Lewis Hamilton and Max Verstappen entered the final round in Abu Dhabi exactly level on points. It was the first time since 1974.",
        },
        {
          heading: "The Final Lap",
          body: "A late Safety Car and a controversial decision by the Race Director set up a one-lap shootout. Verstappen overtook Hamilton on the final lap to win his first title.",
        }
      ],
      quickFact: "The 2021 season saw the lead change between Hamilton and Verstappen 5 times.",
      relatedLessonIds: ["schumacher_era_101", "safety_car_strategy_101"]
    },
    quiz: {
      question: "How many points separated Hamilton and Verstappen going into the final race of 2021?",
      options: ["0 (they were level)", "7 points", "12 points", "25 points"],
      correctIndex: 0,
      explanation: "Correct. They were tied on 369.5 points each, making it a true 'winner takes all' finale."
    }
  },
  {
    id: "drive_to_survive_effect_101",
    title: "The DTS Effect",
    category: "history",
    difficulty: 1,
    xpReward: 10,
    estimatedReadTime: 30,
    triggerConditions: { tierUnlocked: "Rookie" },
    content: {
      hook: "F1 goes Hollywood. How a Netflix show turned a technical sport into a global drama.",
      sections: [
        {
          heading: "New Audience",
          body: "Drive to Survive (DTS) focused on the personalities and politics behind the scenes, attracting millions of new fans, especially in the United States.",
        },
        {
          heading: "The Boom",
          body: "Since the show started in 2019, F1 race attendance and social media engagement have exploded, leading to new races in Miami and Las Vegas.",
        }
      ],
      quickFact: "F1's US viewership increased by over 50% in the three years following the DTS premiere.",
      relatedLessonIds: ["2021_championship_101"]
    },
    quiz: {
      question: "In what year did 'Drive to Survive' premiere?",
      options: ["2015", "2017", "2019", "2021"],
      correctIndex: 2,
      explanation: "Correct. The first season, covering the 2018 championship, launched in March 2019."
    }
  },
  {
    id: "weather_strategy_101",
    title: "The Weather Wildcard",
    category: "strategy",
    difficulty: 2,
    xpReward: 30,
    estimatedReadTime: 45,
    triggerConditions: { resultType: "wet_race" },
    content: {
      hook: "Weather is the ultimate disruptor in Formula 1. A single rain shower can render millions of dollars of simulation data useless in seconds.",
      sections: [
        {
          heading: "The Crossover Point",
          body: "The most critical moment in a wet race is the 'crossover point'—the exact time when the track becomes dry enough for slicks to be faster than intermediates, or vice versa.",
        },
        {
          heading: "Tyre Operating Windows",
          body: "Slicks: 0mm water. Intermediates: 1-3mm water. Full Wets: 3mm+ water. Intermediates can clear 30 liters of water per second at 300km/h.",
        }
      ],
      quickFact: "The 2011 Canadian GP was the longest F1 race ever (4h 4m) due to rain delays.",
      relatedLessonIds: ["compound_overview_101"]
    },
    quiz: {
      question: "What is the 'crossover point' in F1 strategy?",
      options: [
        "When two cars collide in a corner",
        "The moment when one tyre type becomes faster than another due to track conditions",
        "When a driver overtakes for the lead",
        "The point where the pit lane entry meets the track"
      ],
      correctIndex: 1,
      explanation: "Exactly! It's the point where the track conditions favor a different tyre compound for maximum pace."
    }
  },
  {
    id: "silly_season_101",
    title: "Silly Season 101",
    category: "history",
    difficulty: 1,
    xpReward: 20,
    estimatedReadTime: 45,
    triggerConditions: { predictionType: "rumour" },
    content: {
      hook: "In F1, the fastest moves don't always happen on the track. Welcome to the Silly Season.",
      sections: [
        {
          heading: "What is Silly Season?",
          body: "It's the period (usually July to November) when driver contracts, team buyouts, and paddock politics dominate the news. It's called 'Silly' because the rumours can get wild before the official announcements."
        },
        {
          heading: "The Contract Game",
          body: "Drivers often have 'exit clauses' based on performance. If a top driver becomes available, it triggers a 'musical chairs' effect across the entire grid."
        }
      ],
      quickFact: "The most famous Silly Season move: Sebastian Vettel announcing his departure from Red Bull for Ferrari in 2014, which caught the team completely by surprise.",
      relatedLessonIds: ["driver_market_dynamics", "f1_contracts_101"]
    },
    quiz: {
      question: "When does Silly Season typically peak?",
      options: ["January to March", "July to November", "During the winter break", "Only on race days"],
      correctIndex: 1,
      explanation: "Correct. The summer break and the final European races are when most contract negotiations reach their climax."
    }
  },
  {
    id: "f1_contracts_101",
    title: "F1 Contracts & Clauses",
    category: "regulations",
    difficulty: 2,
    xpReward: 25,
    estimatedReadTime: 60,
    triggerConditions: { predictionType: "rumour" },
    content: {
      hook: "An F1 contract is more than just a salary. It's a complex web of performance targets and legal escape hatches.",
      sections: [
        {
          heading: "Performance Clauses",
          body: "Top drivers often have clauses allowing them to leave if the team isn't in the top 3 of the standings by a certain date (like August 1st)."
        },
        {
          heading: "The 'Number 1' Status",
          body: "Some contracts specify 'priority' on strategy or new parts, though teams rarely admit this publicly. This is a major source of intra-team tension."
        }
      ],
      quickFact: "Oscar Piastri's 2022 move to McLaren was a legal battle over whether his Alpine contract was actually valid. McLaren won.",
      relatedLessonIds: ["silly_season_101", "team_politics_101"]
    },
    quiz: {
      question: "What is a common 'exit clause' for a top driver?",
      options: ["The car color changes", "The team falls below a certain championship position", "The driver wants a holiday", "The team principal retires"],
      correctIndex: 1,
      explanation: "Exactly. Performance-based exit clauses are standard for elite drivers to ensure they aren't stuck in a slow car."
    }
  },
  {
    id: "engine_deals_politics",
    title: "Engine Deals & Politics",
    category: "2026",
    difficulty: 3,
    xpReward: 30,
    estimatedReadTime: 60,
    triggerConditions: { predictionType: "rumour" },
    content: {
      hook: "In 2026, the power unit is everything. Choosing the right partner can make or break a team for a decade.",
      sections: [
        {
          heading: "Works vs Customer",
          body: "A 'Works' team (like Ferrari or Mercedes) builds their own engine. A 'Customer' team (like McLaren) buys it. Works teams have better integration, but customers can sometimes beat them with better chassis design."
        },
        {
          heading: "The 2026 Shift",
          body: "With Audi entering and Ford partnering Red Bull, the engine landscape is shifting. Teams are locking in 5-10 year deals to ensure stability for the new regulations."
        }
      ],
      quickFact: "Red Bull founded their own engine division, 'Red Bull Powertrains', specifically to avoid being a customer team in the future.",
      relatedLessonIds: ["2026_regs_overview", "audi_f1_entry"]
    },
    quiz: {
      question: "What is the main advantage of being a 'Works' team?",
      options: ["Cheaper engines", "Better integration between the engine and the chassis", "More sponsors", "Faster pit stops"],
      correctIndex: 1,
      explanation: "Correct. Designing the car and engine together allows for much tighter packaging and better overall performance."
    }
  }
];
