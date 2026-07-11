import { getTeam } from "@/lib/mock-data";
import { formatNepalDateTime } from "@/lib/time";
import type { Match } from "@/lib/types";
import { Link } from "@tanstack/react-router";
import { ChevronRight, MapPin } from "lucide-react";
import { Badge } from "./ui/badge";
import { CountdownTimer } from "./countdown-timer";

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

export function MatchCard({ m }: { m: Match }) {
  console.log(m);
  const renderStatus =
    m.status === "live" ? (
      <span className="inline-flex items-center gap-1.5 bg-live/15 text-[10px] font-bold uppercase text-live px-2.5 py-1 rounded-full tracking-wider">
        <span className="h-1.5 w-1.5 rounded-full bg-live animate-pulse" />
        {m.status}
      </span>
    ) : (
      <Badge className="bg-accent/20 text-accent hover:bg-accent/20 uppercase text-[10px] tracking-wider">
        {m.status}
      </Badge>
    );

  return (
    <div className="card-elevated overflow-hidden hover:border-primary/50 transition-all hover:shadow-glow">
      <div className="flex items-center justify-between border-b border-border/60 bg-surface/50 px-4 py-2 text-xs text-muted-foreground">
        <span>{`Match ${m.matchNumber} · ${m.stage}`}</span>
        {renderStatus}
      </div>
      <div className="p-5">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <TeamBadge teamId={m.team1Id} />
          <div className="font-display text-xl font-bold text-muted-foreground">
            VS
          </div>
          <TeamBadge teamId={m.team2Id} />
        </div>
        <div className="text-sm mt-5 space-y-2">
          <div className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{m.venue}</span>
          </div>
          <div className="text-foreground">
            {formatNepalDateTime(m.startTime)}
          </div>
        </div>

        {m.status === "upcoming" && (
          <div className="p-3 mt-4 bg-background/60 rounded-lg border border-border/60">
            <div className="mb-4 uppercase text-muted-foreground tracking-widest text-[10px]">
              Predictions closes in
            </div>
            <CountdownTimer targertIso={m.startTime}  />
          </div>
        )}
        <div className="flex mt-5 items-center justify-between">
          <Link
            to="/matches"
            className="inline-flex items-center font-semibold gap-1 text-sm text-primary hover:text-primary/80"
          >
            {m.status === "upcoming" ? "Predict now" : "View Match"}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
