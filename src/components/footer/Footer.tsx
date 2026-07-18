import { Link } from "@tanstack/react-router";
import { Trophy } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="mt-24 border-t border-border/60 bg-surface/60">
      <div className="max-w-7xl mx-auto grid gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-md bg-gradient-to-br from-primary to-accent">
              <Trophy className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <div className="font-display font-bold">NPL Predict & Win</div>
              <div className="text-xs text-muted-foreground">
                Unofficial fan platform
              </div>
            </div>
          </div>
          <p className="text-muted-foreground text-sm mt-4">
            Free predictions. Real bragging rights. No betting, no money — just
            cricket.
          </p>
        </div>
        <div>
          <div className="mb-4 text-sm font-semibold">Play</div>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>
              <Link to="/matches" className="hover:text-primary-foreground">
                Matches
              </Link>
            </li>
            <li>
              <Link to="/leaderboard" className="hover:text-primary-foreground">
                Leaderboard
              </Link>
            </li>
            <li>
              <Link to="/predictions" className="hover:text-primary-foreground">
                My Predictions
              </Link>
            </li>
            <li>
              <Link to="/rules" className="hover:text-primary-foreground">
                Rules & Points
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="mb-4 text-sm font-semibold">Explore</div>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>
              <Link to="/teams" className="hover:text-primary-foreground">
                Teams
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary-foreground">
                About
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-primary-foreground">
                Login
              </Link>
            </li>
            <li>
              <Link to="/signup" className="hover:text-primary-foreground">
                Sign up
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="mb-4 text-sm font-semibold">Disclaimer</div>
          <p className="text-sm text-muted-foreground">
            This site is not affiliated with, endorsed by, or connected to the
            Nepal Premier League, Cricket Association of Nepal, or any
            franchise. All team names, player names, and match details are used
            for fan-engagement purposes only.
          </p>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-xs text-center text-muted-foreground">
        © 2026 NPL Predict & Win · All times shown in Nepal Time (NPT)
      </div>
    </footer>
  );
};
