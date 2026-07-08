export function CountdownTimer() {
  const cells = [
    { label: "D", value: "00" },
    { label: "H", value: "01" },
    { label: "M", value: "02" },
    { label: "S", value: "03" },
  ];
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {cells.map((countDown) => (
        <div className="text-center bg-surface/60 border border-border rounded-lg px-3 py-2">
          <div className="text-2xl font-display font-bold sm:text-3xl tabular-nums ">
            {countDown.value}
          </div>
          <div className="text-[10px] tracking-widest uppercase text-muted-foreground">
            {countDown.label}
          </div>
        </div>
      ))}
    </div>
  );
}
