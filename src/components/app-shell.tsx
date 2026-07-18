import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

export const AppShell = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <Navbar />
      <main className="flex-1" >{children}</main>
      <Footer />
    </div>
  );
};
