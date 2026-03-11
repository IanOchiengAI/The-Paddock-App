import { BingoEvent } from "../types";

export const BINGO_EVENTS: BingoEvent[] = [
  // COMMON (12)
  { id: "safety_car", label: "Safety Car", emoji: "🚗", probability: "high" },
  { id: "pit_stop_p1", label: "Race leader pits", emoji: "🔧", probability: "high" },
  { id: "fastest_lap_changes", label: "Fastest lap changes hands", emoji: "⏱️", probability: "high" },
  { id: "team_radio_frustration", label: "Frustrated team radio", emoji: "📻", probability: "high" },
  { id: "drs_overtake", label: "DRS overtake on main straight", emoji: "💨", probability: "high" },
  { id: "tyre_lock_up", label: "Visible tyre lock-up", emoji: "💨", probability: "high" },
  { id: "pit_stop_under_25", label: "Sub 2.5 second pit stop", emoji: "⚡", probability: "high" },
  { id: "position_lap1", label: "3+ positions change on lap 1", emoji: "🏁", probability: "high" },
  { id: "virtual_safety_car", label: "Virtual Safety Car", emoji: "🟡", probability: "high" },
  { id: "teammates_battle", label: "Teammates race each other", emoji: "⚔️", probability: "high" },
  { id: "track_limits", label: "Track limits investigation", emoji: "⚠️", probability: "high" },
  { id: "undercut_works", label: "Undercut changes position", emoji: "🔄", probability: "high" },

  // UNCOMMON (12)
  { id: "dnf", label: "Retirement (DNF)", emoji: "💥", probability: "medium" },
  { id: "safety_car_restart_chaos", label: "Safety car restart incident", emoji: "🚨", probability: "medium" },
  { id: "double_stack", label: "Team double stack pit stop", emoji: "🔁", probability: "medium" },
  { id: "overcut_works", label: "Overcut gains a position", emoji: "📈", probability: "medium" },
  { id: "rain_drops", label: "Rain affects at least one driver", emoji: "🌧️", probability: "medium" },
  { id: "fastest_lap_final", label: "Fastest lap set in last 5 laps", emoji: "🏎️", probability: "medium" },
  { id: "p1_changes", label: "Race lead changes at least twice", emoji: "🔀", probability: "medium" },
  { id: "driver_complaint", label: "Driver complains about tyres", emoji: "📻", probability: "medium" },
  { id: "blue_flag_ignored", label: "Blue flag drama", emoji: "🔵", probability: "medium" },
  { id: "penalty_issued", label: "Time penalty issued", emoji: "⏰", probability: "medium" },
  { id: "collision", label: "Car-to-car contact", emoji: "💥", probability: "medium" },
  { id: "strategy_split", label: "Top team splits strategy", emoji: "🔀", probability: "medium" },

  // RARE (10)
  { id: "red_flag", label: "Red flag", emoji: "🚩", probability: "low" },
  { id: "podium_surprise", label: "Surprise podium (P6+ on grid)", emoji: "🏆", probability: "low" },
  { id: "safety_car_lap1", label: "Safety car on lap 1", emoji: "🚗", probability: "low" },
  { id: "multiple_dnf", label: "3+ retirements", emoji: "💥", probability: "low" },
  { id: "pit_lane_speeding", label: "Pit lane speeding penalty", emoji: "🚨", probability: "low" },
  { id: "championship_leader_dnf", label: "Championship leader DNF", emoji: "😱", probability: "low" },
  { id: "inter_to_slick", label: "Intermediate to slick gamble wins", emoji: "🎲", probability: "low" },
  { id: "fastest_last_lap", label: "Fastest lap on final lap", emoji: "🔥", probability: "low" },
  { id: "new_lap_record", label: "New circuit lap record set", emoji: "📊", probability: "low" },
  { id: "safety_car_final_laps", label: "Safety car in final 5 laps", emoji: "😬", probability: "low" },

  // LEGENDARY (6)
  { id: "last_lap_overtake", label: "Last lap race winner overtake", emoji: "🤯", probability: "very_low" },
  { id: "both_cars_dnf", label: "Both cars from same team DNF", emoji: "💀", probability: "very_low" },
  { id: "win_from_pitlane", label: "Points finish from pit lane start", emoji: "🌟", probability: "very_low" },
  { id: "slick_in_rain", label: "Slick tyres in rain gamble pays off", emoji: "🌧️", probability: "very_low" },
  { id: "ten_second_stop", label: "Pit stop over 10 seconds", emoji: "🐌", probability: "very_low" },
  { id: "fastest_last_to_first", label: "Last to first finish", emoji: "🚀", probability: "very_low" }
];
