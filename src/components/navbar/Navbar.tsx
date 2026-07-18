import { Link } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import { Button } from "../ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/matches", label: "Matches" },
  { to: "/teams", label: "Teams" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/my-predictions", label: "My Predictions" },
  { to: "/rules", label: "Rules" },
  { to: "/about", label: "About" },
] as const;

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur" >
      <div className="mx-auto max-w-7xl grid sm:flex sm:justify-between px-4 py-3 items-center" >
      <Link to="/" className="flex gap-2 items-center min-w-0">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent">
          <Trophy className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="min-w-0">
          <div className="text-lg font-display font-bold truncate leading-none">
            NPL Predict
          </div>
          <div className="text-[10px] text-muted-foreground tracking-widest uppercase truncate">
            & Win · Fan Platform
          </div>
        </div>
      </Link>
      <nav className="gap-1 items-center lg:flex">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            activeOptions={{ exact: link.to === "/" }}
            className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            activeProps={{ className: "bg-secondary text-foreground" }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="items-center gap-2 lg:flex" >
        <Button asChild variant={"ghost"} size={"sm"} ><Link to="/login" >Login</Link></Button>
        <Button asChild size={"sm"} ><Link to="/signup">Sign Up</Link></Button>
      </div>
      </div>
    </header>
  );
};
