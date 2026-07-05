import { Flame } from "lucide-react";

export const HomePage = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
        <Flame className="h-3.5 w-3.5" /> NPL Season · Predict & Win
      </div>
      <h1 className="mt-5" >
        Predict every ball of the <span className="text-gradient-primary">Nepal Premier Legue</span>
      </h1>
    </section>
  );
};
