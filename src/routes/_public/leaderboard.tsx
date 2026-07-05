import { createFileRoute } from "@tanstack/react-router";
import { LeaderboardPage } from "../../features/leaderboard/LeaderboardPage";

export const Route = createFileRoute("/_public/leaderboard")({
  component: LeaderboardPage,
});
