const TZ = "Asia/Kathmandu";

export function formatNepalDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    timeZone: TZ,
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatNepalTime(iso: string): string {
  return (
    new Date(iso).toLocaleTimeString("en-GB", {
      timeZone: TZ,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }) + " NPT"
  );
}

export function formatNepalDateTime(iso: string): string {
  return `${formatNepalDate(iso)} • ${formatNepalTime(iso)}`;
}

/** Prediction deadline: match start time. */
export function predictionDeadline(startTime: string): string {
  return startTime;
}

export function isPredictionLocked(startTime: string): boolean {
  return Date.now() >= new Date(startTime).getTime();
}

export function msUntil(iso: string): number {
  return new Date(iso).getTime() - Date.now();
}

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}
export function toCountdown(ms: number): Countdown {
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: false,
  };
}
