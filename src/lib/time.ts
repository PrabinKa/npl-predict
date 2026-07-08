/** Nepal Time (Asia/Kathmandu, UTC+5:45) formatting helpers. */
const TZ = "Asia/Kathmandu";

export function formatNepalDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    timeZone: TZ, weekday: "short", day: "2-digit", month: "short", year: "numeric",
  });
}

export function formatNepalTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-GB", {
    timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: true,
  }) + " NPT";
}

export function formatNepalDateTime(iso: string): string {
  return `${formatNepalDate(iso)} • ${formatNepalTime(iso)}`;
}