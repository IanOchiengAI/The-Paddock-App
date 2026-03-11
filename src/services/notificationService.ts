import { ErgastRace } from "../types";

const NOTIFICATION_STORAGE_KEY = "paddock_notifications_sent";

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!("Notification" in window)) return false;
  const permission = await Notification.requestPermission();
  return permission === "granted";
};

export const sendNotification = (title: string, body: string) => {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  
  // Check if browser supports notifications
  try {
    new Notification(title, { 
      body, 
      icon: "https://cdn-icons-png.flaticon.com/512/5610/5610944.png" // F1-like icon
    });
  } catch (e) {
    console.error("Notification failed", e);
  }
};

export const scheduleRaceNotifications = (race: ErgastRace, userPoints: number = 0) => {
  if (!("Notification" in window) || Notification.permission !== "granted") return;

  const raceDate = new Date(`${race.date}T${race.time || '00:00:00Z'}`);
  const raceId = `${race.season}-${race.round}`;
  
  const sent = JSON.parse(localStorage.getItem(NOTIFICATION_STORAGE_KEY) || "{}");
  if (!sent[raceId]) sent[raceId] = {};

  const now = new Date();

  // Helper to schedule
  const schedule = (type: string, date: Date, title: string, body: string) => {
    if (date > now && !sent[raceId][type]) {
      const delay = date.getTime() - now.getTime();
      // Only schedule if within a reasonable timeout limit (browsers have limits, but for a few days it's usually fine while tab is open)
      // If delay is too large, it might not trigger, but we re-run this on every load.
      setTimeout(() => {
        sendNotification(title, body);
        markAsSent(raceId, type);
      }, delay);
    }
  };

  // 1. WEDNESDAY 18:00 (4 days before Sunday)
  const wedDate = new Date(raceDate);
  wedDate.setDate(raceDate.getDate() - 4);
  wedDate.setHours(18, 0, 0, 0);
  schedule("wednesday", wedDate, "Paddock Ready", `Your prediction card for ${race.raceName} is ready. Qualifying is in 3 days. 🏎️`);

  // 2. SATURDAY 09:00 (1 day before Sunday)
  const satDate = new Date(raceDate);
  satDate.setDate(raceDate.getDate() - 1);
  satDate.setHours(9, 0, 0, 0);
  schedule("saturday", satDate, "Qualifying Reminder", "Qualifying starts in 2 hours. Lock in your pole position pick before it's too late.");

  // 3. SUNDAY 13:00
  const sunStartNotif = new Date(raceDate);
  sunStartNotif.setHours(13, 0, 0, 0);
  schedule("sunday_start", sunStartNotif, "Lights Out Soon", `Lights out in 1 hour. Your 5 predictions are active. Time to watch them play out. 🏁`);

  // 4. SUNDAY 18:00
  const sunEndNotif = new Date(raceDate);
  sunEndNotif.setHours(18, 0, 0, 0);
  schedule("sunday_end", sunEndNotif, "Race Results", `Race results are in. You scored ${userPoints}/50 pts. See how your friends did on the leaderboard.`);
};

const markAsSent = (raceId: string, type: string) => {
  const sent = JSON.parse(localStorage.getItem(NOTIFICATION_STORAGE_KEY) || "{}");
  if (!sent[raceId]) sent[raceId] = {};
  sent[raceId][type] = true;
  localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(sent));
};
