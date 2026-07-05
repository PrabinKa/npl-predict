import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Award, ChevronRight, Flame, Target, Zap } from "lucide-react";

export const HomePage = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
        <Flame className="h-3.5 w-3.5" /> NPL Season · Predict & Win
      </div>
      <h1 className="mt-5 text-4xl font-display font-bold leading-[1.05] sm:text-5xl md:text-6xl ">
        Predict every ball of the{" "}
        <span className="text-gradient-primary">Nepal Premier Legue</span>.
      </h1>
      <p className="mt-5 text-base text-muted-foreground sm:text-lg max-w-xl">
        Free to play. No betting, no wallets, no odds — just cricket. Call the
        winner, the toss, totals, fours and sixes. Earn points. Climb the
        leaderboard. Represent your city.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size={"lg"} className="bg-primary hover:bg-primary/90">
          <Link to="/matches">
            Start Predicting
            <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant={"outline"} size={"lg"}>
          <Link to="/leaderboard">View Leaderboard</Link>
        </Button>
      </div>
      <div className="grid grid-cols-3 max-w-md mt-8 gap-4">
        {[
          {
            icon: Target,
            label: "Predict 5 stats",
            sub: "Winner · Toss · Total · 4s · 6s",
          },
          {
            icon: Zap,
            label: "Auto-Lock",
            sub: "At match start(NPT)",
          },
          {
            icon: Award,
            label: "Earn points",
            sub: "Upto 140 per match",
          },
        ].map((f, i) => (
          <div
            key={i}
            className="border border-border/60 p-3 rounded-lg bg-surface/40"
          >
            <f.icon className="text-primary h-5 w-5" />
            <div className="text-sm font-semibold mt-2">{f.label}</div>
            <div className="text-[11px] text-muted-foreground">
              {f.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
