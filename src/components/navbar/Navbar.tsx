import { Link } from "@tanstack/react-router";
import { Menu, Trophy, X } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { cn } from "@/utils/cn";

const links = [
  { to: "/", label: "Home" },
  { to: "/matches", label: "Matches" },
  { to: "/teams", label: "Teams" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/predictions", label: "My Predictions" },
  { to: "/rules", label: "Rules" },
  { to: "/about", label: "About" },
] as const;

export const Navbar = () => {
  const [openNav, setOpenNav] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-7xl grid grid-cols-[minmax(0,1fr)_auto] sm:flex sm:justify-between px-4 py-3 gap-4 items-center">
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
        <nav className="gap-1 items-center lg:flex hidden">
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
        <div className="items-center gap-2 lg:flex hidden">
          <Button asChild variant={"ghost"} size={"sm"}>
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild size={"sm"}>
            <Link to="/signup">Sign Up</Link>
          </Button>
        </div>
        <button
          className={cn("border border-border lg:hidden p-2 rounded-md")}
          onClick={() => setOpenNav(!openNav)}
          aria-label="Toggle Menu"
        >
          {openNav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div
        className={cn(
          "border-t border-border/60 lg:hidden",
          openNav ? "block" : "hidden",
        )}
      >
        <div className="flex flex-col mx-auto max-w-7xl gap-1 px-4 py-3">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpenNav(false)}
              activeOptions={{ exact: link.to === "/" }}
              className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 pt-3 flex gap-2 border-t border-border">
            <Button
              asChild
              variant="outline"
              className="flex-1"
              onClick={() => setOpenNav(false)}
            >
              <Link to="/login">Login</Link>
            </Button>
            <Button
              asChild
              className="flex-1 bg-primary hover:bg-primary/90"
              onClick={() => setOpenNav(false)}
            >
              <Link to="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
