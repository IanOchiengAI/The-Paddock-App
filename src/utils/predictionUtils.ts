import { ErgastDriverStanding, PredictionQuestion, ErgastResult } from "../types";

export const generateWeeklyQuestions = (
  standings: ErgastDriverStanding[],
  constructorStandings: any[],
  raceName: string
): PredictionQuestion[] => {
  const top4Drivers = standings.slice(0, 4).map(d => `${d.Driver.givenName} ${d.Driver.familyName}`);
  const top4Teams = constructorStandings.slice(0, 4).map(c => c.Constructor.name);
  const leaderName = `${standings[0]?.Driver.givenName} ${standings[0]?.Driver.familyName}`;

  return [
    {
      id: "q1",
      category: "QUALIFYING",
      question: "Who will take pole position?",
      options: top4Drivers,
      correctAnswer: "" // To be filled after Qualy
    },
    {
      id: "q2",
      category: "RACE",
      question: `Who will win the ${raceName}?`,
      options: top4Drivers,
      correctAnswer: "" // To be filled after Race
    },
    {
      id: "q3",
      category: "INCIDENTS",
      question: "Will there be a Safety Car?",
      options: ["Yes", "No"],
      correctAnswer: "" // To be filled after Race
    },
    {
      id: "q4",
      category: "SPEED",
      question: "Which team will have the fastest pit stop?",
      options: top4Teams,
      correctAnswer: "" // To be filled after Race
    },
    {
      id: "q5",
      category: "PODIUM",
      question: `Will ${leaderName} finish on the podium?`,
      options: ["Yes", "No"],
      correctAnswer: "" // To be filled after Race
    },
    {
      id: "q_weather",
      category: "WEATHER",
      question: "What will race day conditions be like?",
      options: ["Dry", "Mixed/Showers", "Full Wet"],
      correctAnswer: "Dry", // Default, will be updated by auto-scoring
      isBonus: true
    }
  ];
};

export const scorePredictions = (
  userPredictions: { questionId: string; selectedAnswer: string }[],
  correctAnswers: Record<string, string>
): number => {
  let points = 0;
  userPredictions.forEach(pred => {
    if (correctAnswers[pred.questionId] && pred.selectedAnswer === correctAnswers[pred.questionId]) {
      // Weather question is worth 20 points
      if (pred.questionId === "q_weather") {
        points += 20;
      } else {
        points += 10;
      }
    }
  });
  return points;
};
