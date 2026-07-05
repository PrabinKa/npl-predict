import { type PropsWithChildren } from "react";

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-[#070C1B] text-white">
      <main>{children}</main>
    </div>
  );
}
