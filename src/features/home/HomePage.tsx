import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Award, ChevronRight, Flame, Target, Zap } from "lucide-react";
import { CountdownTimer, MatchCard, TeamBadge } from "@/components";
import { MATCHES } from "@/lib/mock-data";
import { formatNepalDateTime } from "@/lib/time";

// grid-cols-[1fr_auto_1fr]
// Column 1 → takes remaining space
// Column 2 → takes only the width of its content
// Column 3 → takes remaining space

export const HomePage = () => {
  const upcoming = MATCHES.filter((m) => m.status === "upcoming").slice(0, 3);
  const live = MATCHES.filter((m) => m.status === "live");
  const next = upcoming[0];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
                <Flame className="h-3.5 w-3.5" /> NPL Season · Predict & Win
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
                Predict every ball of the{" "}
                <span className="text-gradient-primary">
                  Nepal Premier League
                </span>
                .
              </h1>
              <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
                Free to play. No betting, no wallets, no odds — just cricket.
                Call the winner, the toss, totals, fours and sixes. Earn points.
                Climb the leaderboard. Represent your city.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90"
                >
                  <Link to="/matches">
                    Start Predicting <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/leaderboard">View Leaderboard</Link>
                </Button>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
                {[
                  {
                    icon: Target,
                    label: "Predict 5 stats",
                    sub: "Winner · Toss · Total · 4s · 6s",
                  },
                  {
                    icon: Zap,
                    label: "Auto-lock",
                    sub: "At match start (NPT)",
                  },
                  {
                    icon: Award,
                    label: "Earn points",
                    sub: "Up to 140 per match",
                  },
                ].map((f, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border/60 bg-surface/40 p-3"
                  >
                    <f.icon className="h-5 w-5 text-primary" />
                    <div className="mt-2 text-sm font-semibold">{f.label}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {f.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next match highlight card */}
            {next && (
              <div className="card-elevated relative overflow-hidden p-6 sm:p-8">
                <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-accent/20" />
                <div className="relative">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Next Match
                    </span>
                    <span className="rounded-full bg-accent/20 px-2.5 py-1 text-[10px] font-bold uppercase text-accent">
                      Match {next.matchNumber}
                    </span>
                  </div>
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                    <TeamBadge teamId={next.team1Id} size="lg" />
                    <div className="font-display text-2xl font-bold text-muted-foreground">
                      VS
                    </div>
                    <TeamBadge teamId={next.team2Id} size="lg" />
                  </div>
                  <div className="mt-5 text-center text-sm text-muted-foreground">
                    {formatNepalDateTime(next.startTime)} · {next.venue}
                  </div>
                  <div className="mt-6">
                    <div className="mb-2 text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Predictions close in
                    </div>
                    <CountdownTimer />
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className="mt-6 w-full bg-primary hover:bg-primary/90"
                  >
                    <Link to="/matches" params={{ matchId: next.id }}>
                      Make your prediction
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        {live.length > 0 && (
          <div className="md-10">
            <div className="flex items-center mb-6 gap-3">
              <span className="h-2.5 w-2.5 bg-live animate-pulse inline-flex rounded-full" />
              <h2 className="font-display text-2xl font-bold sm:text-xl">
                Live now
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 " >
              {live.map((m) => (
                <MatchCard key={m.id} m={m} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
};
