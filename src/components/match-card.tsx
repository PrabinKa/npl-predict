import { getTeam } from "@/lib/mock-data";

export function TeamBadge({
  teamId,
  size = "md",
}: {
  teamId: string;
  size?: "sm" | "md" | "lg";
}) {
  const team = getTeam(teamId);
  if (!team) return null;

  const dim =
    size === "lg"
      ? "text-xl h-16 w-16"
      : size === "sm"
        ? "text-xs h-8 w-8"
        : "text-sm h-12 w-12";

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`grid ${dim} place-items-center rounded-full text-white font-display font-bold shadow-card shrink-0`}
        style={{
          background: `linear-gradient(135deg, ${team.color}, ${team.color}CC)`,
        }}
      >
        {team.shortName}
      </div>

      {size !== "sm" && (
        <div className="text-xs font-semibold leading-tight text-center">
          {team.name}
        </div>
      )}
    </div>
  );
}

export function MatchCard() {
  return (
    <div>
      <span>match card</span>
    </div>
  );
}
