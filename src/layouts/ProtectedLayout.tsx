import { type PropsWithChildren } from "react";

export const ProtectedLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen bg-[#070C1B] text-white">
      <main>{children}</main>
    </div>
  );
};
