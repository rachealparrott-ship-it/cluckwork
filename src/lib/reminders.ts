import { db } from "./db";
import { localToday, reminderMilestonesFor } from "./schedule";
import { pushEnabledHere } from "./push";

export function notificationsSupported() {
  return typeof window !== "undefined" && "Notification" in window;
}

export async function requestNotifications(): Promise<NotificationPermission | "unsupported"> {
  if (!notificationsSupported()) return "unsupported";
  return Notification.requestPermission();
}

/** Show a notification for each of today's milestones that hasn't been shown yet. */
export async function checkReminders() {
  if (!notificationsSupported() || Notification.permission !== "granted") return;
  // Cloud reminders cover this device; avoid double alerts.
  if (pushEnabledHere()) return;
  const today = localToday();
  const batches = await db.batches.where("status").equals("active").toArray();
  for (const b of batches) {
    for (const m of reminderMilestonesFor(b.setDate)) {
      if (m.date !== today) continue;
      const key = `${b.id}:${m.kind}`;
      if (await db.reminders.get(key)) continue;
      // An older version may already have delivered the separate final-candling alert.
      if (m.kind === "lockdown" && await db.reminders.get(`${b.id}:candle3`)) continue;
      const body = `${b.name}: ${m.label} (day ${m.day})`;
      const reg = await navigator.serviceWorker?.getRegistration().catch(() => undefined);
      if (reg) reg.showNotification("Hatch & Flock", { body, icon: "/icon-192.png" });
      else new Notification("Hatch & Flock", { body, icon: "/icon-192.png" });
      await db.reminders.put({ key });
    }
  }
}
