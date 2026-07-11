import { msUntil, toCountdown } from "@/lib/time";
import { useEffect, useState } from "react";

interface Props {
  targertIso: string;
  compact?: boolean;
}

export function CountdownTimer({ targertIso, compact }: Props) {
  const [countdown, setCountdown] = useState(() =>
    toCountdown(msUntil(targertIso)),
  );

  useEffect(() => {
    const time = setInterval(
      () => setCountdown(toCountdown(msUntil(targertIso))),
      1000,
    );

    return () => clearInterval(time);
  }, [targertIso]);

  console.log(countdown)

  const cells = [
    { label: "D", value: countdown.days },
    { label: "H", value: countdown.hours },
    { label: "M", value: countdown.minutes },
    { label: "S", value: countdown.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {cells.map((countDown) => (
        <div className="text-center bg-surface/60 border border-border rounded-lg px-3 py-2">
          <div className="text-2xl font-display font-bold sm:text-3xl tabular-nums ">
            {String(countDown.value).padStart(2, "0")}
          </div>
          <div className="text-[10px] tracking-widest uppercase text-muted-foreground">
            {countDown.label}
          </div>
        </div>
      ))}
    </div>
  );
}
