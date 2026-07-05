import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ProtectedLayout } from "../../layouts";

export const Route = createFileRoute("/_protected")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <ProtectedLayout>
      <Outlet />
    </ProtectedLayout>
  );
}
