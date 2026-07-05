import type { PropsWithChildren } from "react";

export const PublicLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex min-h-screen flex-col bg-pitch">
      <main>{children}</main>
    </div>
  );
};
